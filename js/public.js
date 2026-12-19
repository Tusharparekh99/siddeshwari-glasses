/* ==========================================================================
   SIDDESHWARI GLASS & ALUMINIUM - PUBLIC WEBSITE SCREENS & CALCULATORS
   ========================================================================== */

(function (global) {
  const { esc, calculateGlassItem, calculateAluminiumItem, getEffectivePrice, getProductThicknessPrice, unitShort, showToast, openLightbox, logoSVG } = global.ApexUI;
  const { IMG, formatINR } = global.ApexData;

  function renderPublicHeader(activeRoute) {
    const s = ApexApp.state.settings;
    const navItems = [
      { id: 'home', label: 'Home' },
      { id: 'products', label: 'Products' },
      { id: 'projects', label: 'Our Previous Work' },
      { id: 'about', label: 'About Us' },
      { id: 'contact', label: 'Contact Us' }
    ];

    const waUrl = `https://wa.me/${esc(s.whatsapp)}?text=${encodeURIComponent('Hello, I would like to enquire about Glass & Aluminium solutions.')}`;

    const effectiveNav = activeRoute === 'product-detail' ? 'products'
      : activeRoute === 'project-detail' ? 'projects'
        : activeRoute;

    return `
      <div class="site-header-wrap no-print">
        <header class="site-header">
          <div class="header-inner">
            <div class="brand-logo" onclick="ApexApp.navigate('home')">
              ${logoSVG(false)}
              <div>
                <div class="brand-logo-title">${esc(s.companyName)}</div>
                <div class="brand-logo-sub">Glass &amp; Aluminium Systems</div>
              </div>
            </div>

            <nav class="desktop-nav" aria-label="Main Navigation">
              ${navItems.map((item) => `
                <a class="nav-link ${effectiveNav === item.id ? 'active' : ''}" onclick="ApexApp.navigate('${item.id}')">${item.label}</a>
              `).join('')}
            </nav>

            <div class="header-actions-desktop">
              ${ApexUI.themeToggleBtn()}
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-dashboard')">Admin Portal</button>
              <a class="btn btn-whatsapp btn-sm" href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>
            </div>

            <button class="mobile-menu-btn" onclick="ApexPublic.toggleMobileMenu()" aria-label="Toggle Menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>

          <div class="mobile-drawer" id="mobile-nav-drawer">
            <div class="mobile-drawer-links">
              ${navItems.map((item) => `
                <a class="nav-link ${activeRoute === item.id ? 'active' : ''}" onclick="ApexPublic.toggleMobileMenu(false); ApexApp.navigate('${item.id}')">${item.label}</a>
              `).join('')}
              <a class="nav-link" onclick="ApexPublic.toggleMobileMenu(false); ApexApp.toggleTheme()">${ApexApp.ui.theme === 'dark' ? '&#9728; Switch to Light Mode' : '&#9790; Switch to Dark Mode'}</a>
              <a class="nav-link" onclick="ApexPublic.toggleMobileMenu(false); ApexApp.navigate('admin-dashboard')">Admin &amp; CRM Portal</a>
              <a class="btn btn-whatsapp btn-sm mt-8" href="${waUrl}" target="_blank" rel="noopener">Contact on WhatsApp</a>
            </div>
          </div>
        </header>
      </div>
    `;
  }

  function toggleMobileMenu(force) {
    const el = document.getElementById('mobile-nav-drawer');
    if (!el) return;
    if (typeof force === 'boolean') el.classList.toggle('open', force);
    else el.classList.toggle('open');
  }

  function formatBusinessHoursLines(raw) {
    const parts = String(raw || '')
      .split(/\s*\|\s*|\n+/)
      .map((part) => part.trim().replace(/^Sun:\s*/i, 'Sun : '))
      .filter(Boolean);
    if (!parts.length) return '';
    return parts.map((line) => `<span style="display:block">${esc(line)}</span>`).join('');
  }

  function renderPublicFooter() {
    const s = ApexApp.state.settings;
    const waUrl = `https://wa.me/${esc(s.whatsapp)}`;
    return `
      <footer class="site-footer no-print">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="flex-gap mb-12">
                ${logoSVG(true)}
                <div>
                  <div style="font-weight:800;color:#fff;font-size:1.05rem">${esc(s.companyName)}</div>
                  <div class="text-xs text-muted">Architectural Glass &amp; Aluminium</div>
                </div>
              </div>
              <p class="text-sm" style="color:#9AA5B4;max-width:300px">
                Delivering precision architectural glass, toughened safety glazing, and custom aluminium extrusions for residential, commercial, and industrial spaces.
              </p>
              <div class="mt-16 flex-gap">
                <a class="btn btn-whatsapp btn-sm" href="${waUrl}" target="_blank" rel="noopener">WhatsApp Us</a>
                <button class="btn btn-outline-light btn-sm" onclick="ApexApp.navigate('admin-login')">Admin Portal</button>
              </div>
            </div>

            <div>
              <div class="footer-heading">Quick Links</div>
              <a class="footer-link" onclick="ApexApp.navigate('home')">Home</a>
              <a class="footer-link" onclick="ApexApp.navigate('products')">Product Catalogue</a>
              <a class="footer-link" onclick="ApexApp.navigate('projects')">Our Previous Work</a>
              <a class="footer-link" onclick="ApexApp.navigate('about')">About Us</a>
              <a class="footer-link" onclick="ApexApp.navigate('contact')">Contact Us</a>
            </div>

            <div>
              <div class="footer-heading">Product Categories</div>
              <a class="footer-link" onclick="ApexPublic.filterProductsFromFooter('Glass Products')">Clear &amp; Float Glass</a>
              <a class="footer-link" onclick="ApexPublic.filterProductsFromFooter('Glass Products', 'Toughened Glass')">Toughened Safety Glass</a>
              <a class="footer-link" onclick="ApexPublic.filterProductsFromFooter('Glass Products', 'Laminated Glass')">Laminated Acoustic Glass</a>
              <a class="footer-link" onclick="ApexPublic.filterProductsFromFooter('Aluminium Sections', 'Aluminium Sliding Sections')">Aluminium Sliding Sections</a>
              <a class="footer-link" onclick="ApexPublic.filterProductsFromFooter('Aluminium Sections', 'Aluminium Door Sections')">Aluminium Door &amp; Window</a>
              <a class="footer-link" onclick="ApexPublic.filterProductsFromFooter('Aluminium Sections', 'Aluminium Profiles')">Architectural Profiles</a>
            </div>

            <div>
              <div class="footer-heading">Contact Information</div>
              <p class="text-sm mb-8" style="color:#CBD5E1">${esc(s.address)}</p>
              <p class="text-sm mb-8">Phone: <strong style="color:#fff">${esc(s.phone)}</strong></p>
              <p class="text-sm mb-8">Email: <strong style="color:#fff">${esc(s.email)}</strong></p>
              <p class="text-xs text-muted mb-12">${formatBusinessHoursLines(s.businessHours)}</p>
              <div class="flex-gap">
                <a class="badge badge-silver" href="#contact" onclick="ApexApp.navigate('contact')">LinkedIn</a>
                <a class="badge badge-silver" href="#contact" onclick="ApexApp.navigate('contact')">Instagram</a>
                <a class="badge badge-silver" href="#contact" onclick="ApexApp.navigate('contact')">Facebook</a>
              </div>
            </div>
          </div>

          <div class="flex-between mt-24 text-xs" style="color:#7C8A9B">
            <span>&copy; 2026–2027 ${esc(s.companyName)} All rights reserved.</span>
            <span>Designed &amp; Developed By Tushar Parekh</span>
          </div>
        </div>
      </footer>
    `;
  }

  function filterProductsFromFooter(mainCat, subCat = '') {
    ApexApp.ui.catalogFilters.mainCategory = mainCat;
    ApexApp.ui.catalogFilters.subcategory = subCat;
    ApexApp.navigate('products');
  }

  // =========================================================================
  // PAGE 1: HOME PAGE
  // =========================================================================
  function renderHome() {
    const state = ApexApp.state;
    const s = state.settings;
    const featuredProducts = state.products.filter((p) => p.status === 'Active' && p.featured).slice(0, 6);
    const featuredProjects = state.projects
      .filter((p) => p.published)
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .slice(0, 3);

    const advantages = [
      {
        title: 'Quality Products',
        desc: 'IS-certified architectural float, toughened, and laminated glass paired with 6063-T5/T6 anodized aluminium extrusions.',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'
      },
      {
        title: 'Professional Workmanship',
        desc: 'Precision laser measurement, CNC profile cutting, and clean site installation by trained fabrication specialists.',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>'
      },
      {
        title: 'Competitive Pricing',
        desc: 'Transparent square-foot and running-foot calculations with clear itemised quotations and zero hidden surprises.',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10"/><path d="M7 12h4"/><path d="M15 12h2"/><path d="M7 16h4"/><path d="M15 16h2"/></svg>'
      },
      {
        title: 'Customised Solutions',
        desc: 'Tailor-made partitions, acoustic cabins, sliding systems, and shower enclosures engineered for your exact dimensions.',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><path d="M13 17h8"/><path d="M17 13v8"/></svg>'
      },
      {
        title: 'Experienced Team',
        desc: 'Over 15 years serving homeowners, architects, interior designers, and commercial builders across Gujarat.',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>'
      },
      {
        title: 'Customer Satisfaction',
        desc: 'Dedicated after-sales support, timely delivery schedules, and documented warranty assurance.',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
      }
    ];

    const services = [
      { title: 'Glass Supply', desc: 'Direct supply of Clear, Toughened, Frosted, Laminated, Reflective, and Tinted glass in custom sizes.' },
      { title: 'Glass Installation', desc: 'End-to-end site glazing for facades, railings, skylights, and frameless interior enclosures.' },
      { title: 'Aluminium Fabrication', desc: 'Precision mitered cutting, powder coating, and assembly of structural and architectural sections.' },
      { title: 'Aluminium Doors & Windows', desc: '2-track/3-track sliders, casement windows, top-hung ventilators, and heavy commercial entrance doors.' },
      { title: 'Glass Partitions', desc: 'Acoustic toughened glass cabin walls with slim aluminium channels and hydraulic patch fittings.' },
      { title: 'Repair & Maintenance', desc: 'Floor spring replacement, roller servicing, glass panel replacement, and weather-seal restoration.' },
      { title: 'Custom Glass & Aluminium Work', desc: 'Bespoke architectural projects developed in close coordination with architects and contractors.' }
    ];

    const testimonials = [
      { name: 'Ar. Nirav Parekh', role: 'Principal Architect, Studio Grid (Demo)', quote: 'Their slim-frame toughened glass partitions gave our client’s corporate floor a seamless acoustic finish right on schedule.' },
      { name: 'Ritesh Agrawal', role: 'Homeowner, Bopal (Demo)', quote: 'Using the online calculator gave us a realistic estimate upfront, and the final sliding doors operate effortlessly.' },
      { name: 'Kunal Mehta', role: 'Project Manager, Skyline Infra (Demo)', quote: 'Reliable material quality, clean itemised billing, and responsive coordination from quotation to final handover.' }
    ];

    return `
      <!-- HERO SECTION (ARCHITECTURAL GLASS BUILDINGS + FROSTED HUD) -->
      <section class="hero-section">
        <img src="${IMG.hero}" alt="Modern architectural glass and aluminium building facade" class="hero-bg">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="hero-grid">
            <div>
              <div class="hero-tag"><span class="hero-tag-dot"></span> Architectural Glass &amp; Aluminium Studio</div>
              <h1 class="hero-title">Premium Glass &amp; Aluminium Solutions for Every Space</h1>
              <p class="hero-desc">
                Delivering quality glass products, aluminium sections, and customised solutions for residential and commercial spaces.
              </p>
              <div class="hero-cta-group">
                <button class="btn btn-accent btn-lg" onclick="ApexApp.navigate('products')">Explore Products &rarr;</button>
                <button class="btn btn-outline-light btn-lg" onclick="ApexApp.navigate('projects')">View Our Previous Work</button>
                <button class="btn btn-outline-light btn-lg" onclick="ApexApp.navigate('contact')">Contact Us</button>
              </div>
            </div>

            <div class="hero-spec-panel">
              <div class="flex-between">
                <span class="text-xs fw-700" style="letter-spacing:0.08em;text-transform:uppercase;color:#93C5FD">Architectural Standards</span>
                <span class="mono-code text-xs" style="color:#CBD5E1">IS 2553 / 6063-T6</span>
              </div>
              <div class="mt-8" style="font-size:1.15rem;font-weight:700;color:#fff">Precision Glass &amp; Extrusion Engineering</div>
              <p class="text-sm mt-8" style="color:#CBD5E1">
                Certified toughened, laminated, and acoustic glazing paired with heavy-duty anodized aluminium profiles.
              </p>
              <div class="hero-stat-grid">
                <div class="hero-stat">
                  <div class="hero-stat-val tabular-nums">${state.products.filter((p) => p.status === 'Active').length}+</div>
                  <div class="hero-stat-lbl">Glass &amp; Alu Lines</div>
                </div>
                <div class="hero-stat">
                  <div class="hero-stat-val tabular-nums">${state.projects.filter((p) => p.published).length * 45}+</div>
                  <div class="hero-stat-lbl">Completed Sites</div>
                </div>
                <div class="hero-stat">
                  <div class="hero-stat-val">4–24mm</div>
                  <div class="hero-stat-lbl">Glass Thicknesses</div>
                </div>
                <div class="hero-stat">
                  <div class="hero-stat-val">15+ Yrs</div>
                  <div class="hero-stat-lbl">Industry Legacy</div>
                </div>
              </div>
              <div class="flex-gap mt-16">
                <button class="btn btn-primary btn-sm" style="flex:1;border:1px solid rgba(255,255,255,0.22)" onclick="ApexApp.navigate('products')">Browse Catalogue</button>
                <a class="btn btn-whatsapp btn-sm" style="flex:1" href="https://wa.me/${esc(s.whatsapp)}" target="_blank" rel="noopener">WhatsApp Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FEATURED PRODUCTS -->
      <section class="section">
        <div class="container">
          <div class="section-header" data-reveal>
            <div>
              <span class="section-eyebrow">Product Range</span>
              <h2 class="section-title">Featured Glass &amp; Aluminium Products</h2>
              <p class="section-subtitle">Translucent architectural glazing and precision-extruded profiles. All sample rates are illustrative.</p>
            </div>
            <button class="btn btn-outline" onclick="ApexApp.navigate('products')">View Full Catalogue &rarr;</button>
          </div>
          <div class="grid-3" data-reveal>
            ${featuredProducts.map((p) => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- OUR PREVIOUS WORK PREVIEW -->
      <section class="section section-glass">
        <div class="container">
          <div class="section-header" data-reveal>
            <div>
              <span class="section-eyebrow">Portfolio</span>
              <h2 class="section-title">Our Previous Work</h2>
              <p class="section-subtitle">Inspected installations delivered across commercial offices, luxury residences, and industrial facilities.</p>
            </div>
            <button class="btn btn-primary" onclick="ApexApp.navigate('projects')">View All Projects &rarr;</button>
          </div>
          <div class="grid-3" data-reveal>
            ${featuredProjects.map((prj) => renderProjectCard(prj)).join('')}
          </div>
        </div>
      </section>

      <!-- WHY CHOOSE US (MODERN ASYMMETRIC BENTO GRID) -->
      <section class="section">
        <div class="container">
          <div class="section-header" data-reveal>
            <div>
              <span class="section-eyebrow">Why Choose Us</span>
              <h2 class="section-title">Engineered for Clarity &amp; Structural Precision</h2>
            </div>
          </div>
          <div class="bento-grid" data-reveal>
            ${advantages.map((a, idx) => {
      const spans = ['bento-span-7', 'bento-span-5', 'bento-span-4', 'bento-span-4', 'bento-span-4', 'bento-span-12'];
      const spanClass = idx === 5 ? 'bento-span-8' : (idx === 4 ? 'bento-span-4' : spans[idx]);
      return `
                <div class="bento-tile ${spanClass}">
                  <div class="bento-icon-wrap" aria-hidden="true">${a.icon}</div>
                  <h3 style="font-size:1.12rem;font-weight:700;margin-bottom:8px">${esc(a.title)}</h3>
                  <p class="text-sm text-secondary">${esc(a.desc)}</p>
                </div>
              `;
    }).join('')}
          </div>
        </div>
      </section>

      <!-- OUR SERVICES (DARK FROSTED ARCHITECTURAL GLASS OVER SKYSCRAPERS) -->
      <section class="section section-dark-glass">
        <div class="container">
          <div class="section-header" data-reveal>
            <div>
              <span class="section-eyebrow">What We Do</span>
              <h2 class="section-title">Our Core Services</h2>
              <p class="section-subtitle" style="color:#CBD5E1">Complete supply, fabrication, installation, and maintenance under one roof.</p>
            </div>
            <button class="btn btn-outline-light" onclick="ApexApp.navigate('contact')">Enquire for Custom Work &rarr;</button>
          </div>
          <div class="grid-3" data-reveal>
            ${services.map((srv, idx) => `
              <div class="bento-dark-tile" ${idx === 6 ? 'style="grid-column: 1 / -1"' : ''}>
                <div class="mono-code text-xs mb-8" style="color:#93C5FD">SERVICE // 0${idx + 1}</div>
                <h3 style="font-size:1.06rem;font-weight:700;color:#fff;margin-bottom:8px">${esc(srv.title)}</h3>
                <p class="text-sm" style="color:#CBD5E1">${esc(srv.desc)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- CUSTOMER TESTIMONIALS (DEMO) -->
      <section class="section section-glass">
        <div class="container">
          <div class="section-header" data-reveal>
            <div>
              <span class="section-eyebrow">Client Feedback</span>
              <h2 class="section-title">Customer Testimonials</h2>
              <p class="section-subtitle">Sample reviews included as demonstration content for prototype presentation.</p>
            </div>
            <span class="illustrative-note">Demonstration Content Only</span>
          </div>
          <div class="grid-3" data-reveal>
            ${testimonials.map((t) => `
              <div class="card card-hover">
                <div class="card-body">
                  <div class="badge badge-silver mb-12">Sample Review (Demo)</div>
                  <p class="text-sm mb-16" style="color:var(--text-primary);font-style:italic">“${esc(t.quote)}”</p>
                  <div class="fw-700 text-sm">${esc(t.name)}</div>
                  <div class="text-xs text-muted">${esc(t.role)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- CONTACT SECTION -->
      <section class="section" data-reveal>
        <div class="container">
          <div class="card">
            <div class="card-body" style="padding:32px">
              <div class="contact-grid">
                <div>
                  <span class="section-eyebrow">Get In Touch</span>
                  <h2 class="section-title">Visit Our Showroom &amp; Fabrication Unit</h2>
                  <p class="text-sm text-secondary mt-8 mb-24">Discuss your architectural drawings, inspect sample sections, or schedule a site measurement.</p>
                  <div class="grid-2" style="gap:16px">
                    <div>
                      <div class="text-xs fw-700 text-muted">BUSINESS ADDRESS</div>
                      <div class="text-sm fw-600 mt-8">${esc(s.address)}</div>
                    </div>
                    <div>
                      <div class="text-xs fw-700 text-muted">BUSINESS HOURS</div>
                      <div class="text-sm fw-600 mt-8" style="line-height:1.55">${formatBusinessHoursLines(s.businessHours)}</div>
                    </div>
                    <div>
                      <div class="text-xs fw-700 text-muted">PHONE &amp; WHATSAPP</div>
                      <div class="text-sm fw-600 mt-8">${esc(s.phone)}</div>
                    </div>
                    <div>
                      <div class="text-xs fw-700 text-muted">EMAIL ADDRESS</div>
                      <div class="text-sm fw-600 mt-8">${esc(s.email)}</div>
                    </div>
                  </div>
                  <div class="flex-gap mt-24">
                    <button class="btn btn-primary" onclick="ApexApp.navigate('contact')">Send Enquiry</button>
                    <a class="btn btn-whatsapp" href="https://wa.me/${esc(s.whatsapp)}" target="_blank" rel="noopener">Chat on WhatsApp</a>
                  </div>
                </div>

                <div style="background:rgba(241,245,250,0.72);border:1px solid var(--silver-300);border-radius:12px;padding:24px;min-height:240px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
                  <div class="badge badge-navy mb-12">Google Maps Location Placeholder</div>
                  <div class="fw-700">SG Highway Industrial Estate, Ahmedabad</div>
                  <p class="text-xs text-muted mt-8" style="max-width:320px">Interactive Google Maps Embed will render here in the production deployment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProductCard(p) {
    return `
      <div class="card card-hover">
        <div class="card-img-wrap">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" class="product-card-img">
        </div>
        <div class="card-body">
          <div class="flex-between mb-8">
            <span class="badge badge-navy">${esc(p.subcategory)}</span>
            <span class="mono-code text-xs text-muted">${esc(p.code)}</span>
          </div>
          <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:6px">${esc(p.name)}</h3>
          <p class="text-sm text-secondary" style="min-height:42px">${esc(p.description.slice(0, 95))}${p.description.length > 95 ? '...' : ''}</p>
          <div class="text-xs text-muted mt-12">
            <strong>Available:</strong> ${(p.thicknesses || []).map((t) => esc(t.label)).join(', ')}
          </div>
          <div class="price-row">
            <span class="price-value tabular-nums">${formatINR(getProductThicknessPrice(p, p.defaultThickness))}</span>
            <span class="price-unit">per ${esc(p.unit)}</span>
          </div>
          <div class="illustrative-note mb-12">Illustrative Price – Actual Price May Vary.</div>
          <div class="flex-gap">
            <button class="btn btn-outline btn-sm" style="flex:1" onclick="ApexApp.navigate('product-detail', { id: '${esc(p.id)}' })">View Details</button>
            <button class="btn btn-primary btn-sm" style="flex:1" onclick="ApexPublic.enquireProduct('${esc(p.name)}')">Enquire Now</button>
          </div>
        </div>
      </div>
    `;
  }

  function enquireProduct(productName) {
    ApexApp.ui.contactSubject = `Product Enquiry: ${productName}`;
    ApexApp.navigate('contact');
  }

  function goCalculateProduct(productId) {
    const product = ApexApp.state.products.find((p) => p.id === productId);
    if (!product) return;
    if (product.mainCategory === 'Glass Products') {
      ApexApp.ui.glassCalcDraft.productId = product.id;
      ApexApp.ui.glassCalcDraft.thickness = product.defaultThickness || (product.thicknesses[0] && product.thicknesses[0].label) || '';
      ApexApp.navigate('admin-glass-calculator');
    } else {
      ApexApp.ui.aluCalcDraft.productId = product.id;
      ApexApp.ui.aluCalcDraft.sectionType = product.defaultThickness || (product.thicknesses[0] && product.thicknesses[0].label) || '';
      ApexApp.navigate('admin-aluminium-calculator');
    }
  }

  // =========================================================================
  // PAGE 2: PRODUCT CATALOGUE & PRODUCT DETAILS
  // =========================================================================
  function renderProductsCatalogue() {
    const state = ApexApp.state;
    const f = ApexApp.ui.catalogFilters;
    const mainCats = Object.keys(state.productCategories);
    const subCats = f.mainCategory
      ? (state.productCategories[f.mainCategory] || [])
      : mainCats.flatMap((mc) => state.productCategories[mc] || []);

    const activeProducts = state.products.filter((p) => p.status === 'Active');
    const allThicknesses = Array.from(new Set(activeProducts.flatMap((p) => (p.thicknesses || []).map((t) => t.label))));
    const allSizes = Array.from(new Set(activeProducts.flatMap((p) => p.sizes || [])));

    let filtered = activeProducts.filter((p) => {
      if (f.mainCategory && p.mainCategory !== f.mainCategory) return false;
      if (f.subcategory && p.subcategory !== f.subcategory) return false;
      if (f.thickness && !(p.thicknesses || []).some((t) => t.label === f.thickness)) return false;
      if (f.size && !(p.sizes || []).includes(f.size)) return false;
      if (f.search) {
        const q = f.search.toLowerCase();
        const hay = `${p.name} ${p.code} ${p.description} ${p.subcategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (f.sort === 'price-asc') {
      filtered.sort((a, b) => getProductThicknessPrice(a, a.defaultThickness) - getProductThicknessPrice(b, b.defaultThickness));
    } else if (f.sort === 'price-desc') {
      filtered.sort((a, b) => getProductThicknessPrice(b, b.defaultThickness) - getProductThicknessPrice(a, a.defaultThickness));
    } else if (f.sort === 'recent') {
      filtered.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    }

    return `
      <section class="section-sm">
        <div class="container">
          <div class="mb-12">
            <button class="btn btn-outline btn-sm" onclick="ApexApp.goBack('home')">&larr; Back</button>
          </div>
          <div class="section-header mb-16">
            <div>
              <span class="section-eyebrow">Catalogue</span>
              <h1 class="section-title">Glass Products &amp; Aluminium Sections</h1>
              <p class="section-subtitle">Browse architectural glazing and precision aluminium sections. All prices shown are illustrative demo values.</p>
            </div>
            <div class="illustrative-note">Illustrative Price – Actual Price May Vary.</div>
          </div>

          <div class="card mb-24">
            <div class="card-body">
              <div class="grid-4" style="gap:12px">
                <div class="form-group">
                  <label class="form-label">Search Products</label>
                  <input data-focus-id="cat-search" class="form-control" placeholder="Name, code, keyword..." value="${esc(f.search)}" oninput="ApexPublic.updateCatalogFilter('search', this.value)">
                </div>
                <div class="form-group">
                  <label class="form-label">Main Category</label>
                  <select class="form-control" onchange="ApexPublic.updateCatalogFilter('mainCategory', this.value)">
                    <option value="">All Categories</option>
                    ${mainCats.map((c) => `<option value="${esc(c)}" ${f.mainCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Subcategory</label>
                  <select class="form-control" onchange="ApexPublic.updateCatalogFilter('subcategory', this.value)">
                    <option value="">All Subcategories</option>
                    ${subCats.map((sc) => `<option value="${esc(sc)}" ${f.subcategory === sc ? 'selected' : ''}>${esc(sc)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Sort By</label>
                  <select class="form-control" onchange="ApexPublic.updateCatalogFilter('sort', this.value)">
                    <option value="recent" ${f.sort === 'recent' ? 'selected' : ''}>Recently Added</option>
                    <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                    <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Thickness / Series</label>
                  <select class="form-control" onchange="ApexPublic.updateCatalogFilter('thickness', this.value)">
                    <option value="">All Thicknesses</option>
                    ${allThicknesses.map((t) => `<option value="${esc(t)}" ${f.thickness === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Available Size</label>
                  <select class="form-control" onchange="ApexPublic.updateCatalogFilter('size', this.value)">
                    <option value="">All Sizes</option>
                    ${allSizes.map((sz) => `<option value="${esc(sz)}" ${f.size === sz ? 'selected' : ''}>${esc(sz)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group" style="justify-content:flex-end">
                  <button class="btn btn-outline" onclick="ApexPublic.resetCatalogFilters()">Reset Filters</button>
                </div>
              </div>
            </div>
          </div>

          <div class="flex-between mb-16">
            <span class="text-sm text-muted">Showing <strong>${filtered.length}</strong> active product(s)</span>
          </div>

          ${filtered.length ? `
            <div class="grid-3">${filtered.map((p) => renderProductCard(p)).join('')}</div>
          ` : `
            <div class="card"><div class="card-body" style="text-align:center;padding:48px">
              <div class="fw-700 mb-8">No products matched your filters</div>
              <button class="btn btn-outline btn-sm" onclick="ApexPublic.resetCatalogFilters()">Clear Filters</button>
            </div></div>
          `}
        </div>
      </section>
    `;
  }

  function updateCatalogFilter(key, val) {
    ApexApp.ui.catalogFilters[key] = val;
    if (key === 'mainCategory') ApexApp.ui.catalogFilters.subcategory = '';
    ApexApp.render();
  }

  function resetCatalogFilters() {
    ApexApp.ui.catalogFilters = { search: '', mainCategory: '', subcategory: '', thickness: '', size: '', sort: 'recent' };
    ApexApp.render();
  }

  function renderProductDetail(productId) {
    const state = ApexApp.state;
    const p = state.products.find((item) => item.id === productId) || state.products[0];
    if (!p) return '<div class="container section">Product not found.</div>';

    if (!ApexApp.ui.selectedProductThickness[p.id]) {
      ApexApp.ui.selectedProductThickness[p.id] = p.defaultThickness || (p.thicknesses[0] && p.thicknesses[0].label) || '';
    }
    const selThick = ApexApp.ui.selectedProductThickness[p.id];
    const activeRate = getProductThicknessPrice(p, selThick);
    const related = state.products.filter((r) => r.id !== p.id && r.mainCategory === p.mainCategory && r.status === 'Active').slice(0, 3);
    const waText = encodeURIComponent(`Hello, I am interested in ${p.name} (${selThick}) listed at illustrative rate ${formatINR(activeRate)} per ${p.unit}.`);

    return `
      <section class="section-sm">
        <div class="container">
          <div class="mb-16">
            <button class="btn btn-outline btn-sm" onclick="ApexApp.goBack('products')">&larr; Back</button>
          </div>

          <div class="card">
            <div class="card-body" style="padding:28px">
              <div class="product-detail-grid">
                <div>
                  <img src="${esc(p.image)}" alt="${esc(p.name)}" class="gallery-main" onclick="ApexUI.openLightbox(['${esc(p.image)}'], 0, '${esc(p.name)}')">
                  <div class="text-xs text-muted mt-8">Click image to enlarge • Product Code: ${esc(p.code)}</div>
                </div>

                <div>
                  <div class="flex-gap mb-8">
                    <span class="badge badge-navy">${esc(p.mainCategory)}</span>
                    <span class="badge badge-silver">${esc(p.subcategory)}</span>
                  </div>
                  <h1 class="section-title">${esc(p.name)}</h1>
                  <p class="text-secondary mt-12">${esc(p.description)}</p>

                  <div class="mt-24">
                    <div class="form-label mb-8">Select Thickness / Series</div>
                    <div class="flex-gap">
                      ${(p.thicknesses || []).map((t) => `
                        <button class="btn btn-sm ${t.label === selThick ? 'btn-primary' : 'btn-outline'}"
                          onclick="ApexPublic.selectDetailThickness('${esc(p.id)}', '${esc(t.label)}')">
                          ${esc(t.label)}
                        </button>
                      `).join('')}
                    </div>
                  </div>

                  <div class="mt-24" style="padding:16px;background:var(--silver-100);border-radius:8px;border:1px solid var(--silver-200)">
                    <div class="text-xs text-muted fw-700">ILLUSTRATIVE RATE (${esc(selThick)})</div>
                    <div class="price-row" style="margin:4px 0">
                      <span class="price-value tabular-nums" style="font-size:1.65rem">${formatINR(activeRate)}</span>
                      <span class="price-unit">per ${esc(p.unit)}</span>
                    </div>
                    <div class="illustrative-note">Illustrative Price – Actual Price May Vary.</div>
                  </div>

                  <div class="mt-16">
                    <div class="form-label mb-8">Available Standard Sizes</div>
                    <div class="flex-gap">
                      ${(p.sizes || []).map((sz) => `<span class="badge badge-silver">${esc(sz)}</span>`).join('')}
                    </div>
                  </div>

                  <div class="flex-gap mt-24">
                    <button class="btn btn-primary btn-lg" onclick="ApexPublic.enquireProduct('${esc(p.name)} (${esc(selThick)})')">Enquire for This Product</button>
                    <a class="btn btn-whatsapp btn-lg" href="https://wa.me/${esc(state.settings.whatsapp)}?text=${waText}" target="_blank" rel="noopener">WhatsApp Enquiry</a>
                  </div>
                </div>
              </div>

              <div class="mt-24 pt-16" style="border-top:1px solid var(--silver-200);padding-top:24px">
                <h3 class="card-title mb-12">Technical Specifications</h3>
                <div class="table-wrap">
                  <table class="data-table">
                    <tbody>
                      <tr><th style="width:260px">Price Unit</th><td>Per ${esc(p.unit)}</td></tr>
                      ${Object.entries(p.specs || {}).map(([k, v]) => `
                        <tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          ${related.length ? `
            <div class="mt-24" style="padding-top:20px">
              <h2 class="card-title mb-16" style="font-size:1.25rem">Related Products</h2>
              <div class="grid-3">${related.map((r) => renderProductCard(r)).join('')}</div>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  function selectDetailThickness(productId, label) {
    ApexApp.ui.selectedProductThickness[productId] = label;
    ApexApp.render();
  }

  // =========================================================================
  // PAGE 3: OUR PREVIOUS WORK / PROJECT PORTFOLIO
  // =========================================================================
  function renderProjectCard(prj) {
    const primary = (prj.images && prj.images[prj.primaryImageIndex || 0]) || IMG.projOffice;
    return `
      <div class="card card-hover">
        <div class="card-img-wrap">
          <img src="${esc(primary)}" alt="${esc(prj.name)}" class="project-card-img">
        </div>
        <div class="card-body">
          <div class="flex-between mb-8">
            <span class="badge badge-navy">${esc(prj.mainCategory)}</span>
            <span class="badge badge-silver">${esc(prj.projectType)}</span>
          </div>
          <div class="text-xs text-muted mb-8">${esc(prj.subcategory)}</div>
          <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:8px">${esc(prj.name)}</h3>
          <p class="text-sm text-secondary mb-16">${esc(prj.description.slice(0, 105))}${prj.description.length > 105 ? '...' : ''}</p>
          <button class="btn btn-primary btn-sm" style="width:100%" onclick="ApexApp.navigate('project-detail', { id: '${esc(prj.id)}' })">View Project Details</button>
        </div>
      </div>
    `;
  }

  function renderProjectsGallery() {
    const state = ApexApp.state;
    const f = ApexApp.ui.projectFilters;
    const mainCats = Object.keys(state.projectCategories);
    const subCats = f.mainCategory
      ? (state.projectCategories[f.mainCategory] || [])
      : mainCats.flatMap((mc) => state.projectCategories[mc] || []);

    // IMPORTANT REQUIREMENT: Only published projects appear on public website, and NO private customer info is shown!
    let list = state.projects
      .filter((p) => p.published)
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .filter((p) => {
        if (f.mainCategory && p.mainCategory !== f.mainCategory) return false;
        if (f.subcategory && p.subcategory !== f.subcategory) return false;
        if (f.projectType && p.projectType !== f.projectType) return false;
        if (f.search) {
          const q = f.search.toLowerCase();
          const hay = `${p.name} ${p.mainCategory} ${p.subcategory} ${p.description} ${p.location || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

    return `
      <section class="section-sm">
        <div class="container">
          <div class="mb-12">
            <button class="btn btn-outline btn-sm" onclick="ApexApp.goBack('home')">&larr; Back</button>
          </div>
          <div class="section-header mb-16">
            <div>
              <span class="section-eyebrow">Project Portfolio</span>
              <h1 class="section-title">Our Previous Work</h1>
              <p class="section-subtitle">Explore completed Glass Work, Aluminium Work, and Combined Architectural installations.</p>
            </div>
            <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-projects')">Manage Portfolio (Admin)</button>
          </div>

          <div class="flex-gap mb-16">
            <button class="btn btn-sm ${!f.mainCategory ? 'btn-primary' : 'btn-outline'}" onclick="ApexPublic.updateProjectFilter('mainCategory', '')">All Work</button>
            ${mainCats.map((mc) => `
              <button class="btn btn-sm ${f.mainCategory === mc ? 'btn-primary' : 'btn-outline'}" onclick="ApexPublic.updateProjectFilter('mainCategory', '${esc(mc)}')">${esc(mc)}</button>
            `).join('')}
          </div>

          <div class="card mb-24">
            <div class="card-body">
              <div class="grid-4" style="gap:12px">
                <div class="form-group">
                  <label class="form-label">Search Projects</label>
                  <input data-focus-id="prj-search" class="form-control" placeholder="Name, location, keyword..." value="${esc(f.search)}" oninput="ApexPublic.updateProjectFilter('search', this.value)">
                </div>
                <div class="form-group">
                  <label class="form-label">Subcategory</label>
                  <select class="form-control" onchange="ApexPublic.updateProjectFilter('subcategory', this.value)">
                    <option value="">All Subcategories</option>
                    ${subCats.map((sc) => `<option value="${esc(sc)}" ${f.subcategory === sc ? 'selected' : ''}>${esc(sc)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Project Type</label>
                  <select class="form-control" onchange="ApexPublic.updateProjectFilter('projectType', this.value)">
                    <option value="">All Types</option>
                    <option value="Residential" ${f.projectType === 'Residential' ? 'selected' : ''}>Residential</option>
                    <option value="Commercial" ${f.projectType === 'Commercial' ? 'selected' : ''}>Commercial</option>
                    <option value="Industrial" ${f.projectType === 'Industrial' ? 'selected' : ''}>Industrial</option>
                  </select>
                </div>
                <div class="form-group" style="justify-content:flex-end">
                  <button class="btn btn-outline" onclick="ApexPublic.resetProjectFilters()">Reset Filters</button>
                </div>
              </div>
            </div>
          </div>

          ${list.length ? `
            <div class="grid-3">${list.map((prj) => renderProjectCard(prj)).join('')}</div>
          ` : `
            <div class="card"><div class="card-body" style="text-align:center;padding:48px">
              <div class="fw-700 mb-8">No published projects matched your filters</div>
              <button class="btn btn-outline btn-sm" onclick="ApexPublic.resetProjectFilters()">Show All Published Projects</button>
            </div></div>
          `}
        </div>
      </section>
    `;
  }

  function updateProjectFilter(key, val) {
    ApexApp.ui.projectFilters[key] = val;
    if (key === 'mainCategory') ApexApp.ui.projectFilters.subcategory = '';
    ApexApp.render();
  }

  function resetProjectFilters() {
    ApexApp.ui.projectFilters = { search: '', mainCategory: '', subcategory: '', projectType: '' };
    ApexApp.render();
  }

  function renderProjectDetail(projectId) {
    const state = ApexApp.state;
    const prj = state.projects.find((p) => p.id === projectId && p.published) || state.projects.find((p) => p.published);
    if (!prj) return '<div class="container section">Project not available.</div>';

    const imgs = (prj.images && prj.images.length) ? prj.images : [IMG.projOffice];
    const activeIdx = ApexApp.ui.projectGalleryIndex[prj.id] ?? (prj.primaryImageIndex || 0);
    const safeIdx = activeIdx < imgs.length ? activeIdx : 0;
    const related = state.projects.filter((r) => r.published && r.id !== prj.id).slice(0, 3);

    return `
      <section class="section-sm">
        <div class="container">
          <div class="mb-16">
            <button class="btn btn-outline btn-sm" onclick="ApexApp.goBack('projects')">&larr; Back</button>
          </div>

          <div class="card">
            <div class="card-body" style="padding:28px">
              <div class="project-detail-grid">
                <div>
                  <img src="${esc(imgs[safeIdx])}" alt="${esc(prj.name)}" class="gallery-main"
                    onclick="ApexPublic.openProjectLightbox('${esc(prj.id)}', ${safeIdx})">
                  <div class="flex-between mt-8">
                    <span class="text-xs text-muted">Click image for full-screen gallery view</span>
                    <button class="btn btn-outline btn-sm" onclick="ApexPublic.openProjectLightbox('${esc(prj.id)}', ${safeIdx})">Full Screen</button>
                  </div>
                  ${imgs.length > 1 ? `
                    <div class="gallery-thumbs">
                      ${imgs.map((img, i) => `
                        <img src="${esc(img)}" class="gallery-thumb ${i === safeIdx ? 'active' : ''}"
                          onclick="ApexPublic.setProjectGalleryIdx('${esc(prj.id)}', ${i})" alt="Thumbnail ${i + 1}">
                      `).join('')}
                    </div>
                  ` : ''}
                </div>

                <div>
                  <div class="flex-gap mb-8">
                    <span class="badge badge-navy">${esc(prj.mainCategory)}</span>
                    <span class="badge badge-silver">${esc(prj.subcategory)}</span>
                    <span class="badge badge-success">${esc(prj.projectType)}</span>
                  </div>
                  <h1 class="section-title">${esc(prj.name)}</h1>
                  <p class="text-secondary mt-12">${esc(prj.description)}</p>

                  <div class="table-wrap mt-24">
                    <table class="data-table">
                      <tbody>
                        <tr><th>Main Category</th><td>${esc(prj.mainCategory)}</td></tr>
                        <tr><th>Subcategory</th><td>${esc(prj.subcategory)}</td></tr>
                        <tr><th>Project Type</th><td>${esc(prj.projectType)}</td></tr>
                        ${prj.location ? `<tr><th>Location</th><td>${esc(prj.location)}</td></tr>` : ''}
                        ${prj.completionDate ? `<tr><th>Completion Date</th><td>${esc(prj.completionDate)}</td></tr>` : ''}
                      </tbody>
                    </table>
                  </div>

                  <div class="demo-banner mt-16">
                    <span><strong>Privacy Safeguard:</strong> Private customer records and billing details are strictly confidential and never displayed in the public portfolio.</span>
                  </div>

                  <div class="flex-gap mt-24">
                    <button class="btn btn-primary btn-lg" onclick="ApexPublic.contactForSimilar('${esc(prj.name)}')">Contact Us for Similar Work</button>
                    <button class="btn btn-outline btn-lg" onclick="ApexApp.navigate('projects')">Explore All Projects</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          ${related.length ? `
            <div class="mt-24" style="padding-top:20px">
              <h2 class="card-title mb-16" style="font-size:1.25rem">Related Completed Projects</h2>
              <div class="grid-3">${related.map((r) => renderProjectCard(r)).join('')}</div>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  function setProjectGalleryIdx(prjId, idx) {
    ApexApp.ui.projectGalleryIndex[prjId] = idx;
    ApexApp.render();
  }

  function openProjectLightbox(prjId, idx) {
    const prj = ApexApp.state.projects.find((p) => p.id === prjId);
    if (!prj) return;
    openLightbox(prj.images || [], idx, prj.name);
  }

  function contactForSimilar(projectName) {
    ApexApp.ui.contactSubject = `Enquiry similar to: ${projectName}`;
    ApexApp.navigate('contact');
  }

  // =========================================================================
  // PAGE 4: GLASS PRICE CALCULATOR
  // =========================================================================
  function renderGlassCalculator(isAdminContext = true) {
    const glassProducts = ApexApp.state.products.filter((p) => p.mainCategory === 'Glass Products' && p.status === 'Active');
    const draft = ApexApp.ui.glassCalcDraft;
    if (!draft.productId && glassProducts.length) {
      draft.productId = glassProducts[0].id;
      draft.thickness = glassProducts[0].defaultThickness || (glassProducts[0].thicknesses[0] && glassProducts[0].thicknesses[0].label) || '';
    }
    const selProd = glassProducts.find((p) => p.id === draft.productId) || glassProducts[0];
    const thicknesses = selProd ? (selProd.thicknesses || []) : [];
    if (selProd && !thicknesses.some((t) => t.label === draft.thickness)) {
      draft.thickness = selProd.defaultThickness || (thicknesses[0] && thicknesses[0].label) || '';
    }
    const autoRate = getProductThicknessPrice(selProd, draft.thickness);

    // Validation (shown only after user interacts with a field or clicks Add / Generate)
    draft.touched = draft.touched || {};
    const errors = {};
    const w = Number(draft.width);
    const h = Number(draft.height);
    const qty = Number(draft.quantity);
    const extra = Number(draft.additionalCharges || 0);
    const disc = Number(draft.discount || 0);

    if (!Number.isFinite(w) || w <= 0) errors.width = 'Enter a valid width greater than 0.';
    if (!Number.isFinite(h) || h <= 0) errors.height = 'Enter a valid height greater than 0.';
    if (!Number.isInteger(qty) || qty <= 0) errors.quantity = 'Enter a whole quantity of 1 or more.';
    if (extra < 0) errors.additionalCharges = 'Additional charges cannot be negative.';
    if (disc < 0) errors.discount = 'Discount cannot be negative.';

    const showErr = (k) => Boolean(errors[k] && (draft.submitted || draft.touched[k]));
    const hasErrors = Object.keys(errors).length > 0;
    const calc = hasErrors
      ? { areaPerPiece: 0, totalArea: 0, basePrice: 0 }
      : calculateGlassItem({ width: w, height: h, unit: draft.unit, quantity: qty, ratePerSqFt: autoRate });

    const finalCurrent = Math.max(0, calc.basePrice + (extra > 0 ? extra : 0) - (disc > 0 ? disc : 0));
    const items = ApexApp.ui.glassCalcItems;
    const listTotal = items.reduce((s, it) => s + Number(it.finalAmount || 0), 0);

    return `
      <section class="${isAdminContext ? '' : 'section-sm'}">
        <div class="${isAdminContext ? '' : 'container'}">
          <div class="section-header mb-16">
            <div>
              <span class="section-eyebrow">Admin Estimator</span>
              <h1 class="section-title">Glass Price Calculator</h1>
              <p class="section-subtitle">Supports Feet, Inches, and Millimetres with automatic square-foot conversion and multi-item quotation transfer.</p>
            </div>
            <span class="illustrative-note">Illustrative Price – Actual Price May Vary.</span>
          </div>

          <div class="calc-layout">
            <div>
              <div class="card mb-24">
                <div class="card-header">
                  <span class="card-title">${draft.editingIndex != null ? 'Edit Glass Item #' + (draft.editingIndex + 1) : 'Configure Glass Piece'}</span>
                  <button class="btn btn-outline btn-sm" onclick="ApexPublic.resetGlassCalculator()">Reset Calculator</button>
                </div>
                <div class="card-body">
                  <div class="form-grid">
                    <div class="form-group">
                      <label class="form-label">Select Glass Product <span class="req">*</span></label>
                      <select class="form-control" onchange="ApexPublic.updateGlassDraft('productId', this.value, true)">
                        ${glassProducts.map((p) => `<option value="${esc(p.id)}" ${p.id === selProd.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Select Glass Thickness <span class="req">*</span></label>
                      <select class="form-control" onchange="ApexPublic.updateGlassDraft('thickness', this.value)">
                        ${thicknesses.map((t) => `<option value="${esc(t.label)}" ${t.label === draft.thickness ? 'selected' : ''}>${esc(t.label)} (${formatINR(getEffectivePrice(t))}/sq.ft.)</option>`).join('')}
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Measurement Unit <span class="req">*</span></label>
                      <select class="form-control" onchange="ApexPublic.updateGlassDraft('unit', this.value)">
                        <option value="Feet" ${draft.unit === 'Feet' ? 'selected' : ''}>Feet (ft)</option>
                        <option value="Inches" ${draft.unit === 'Inches' ? 'selected' : ''}>Inches (in)</option>
                        <option value="Millimetres" ${draft.unit === 'Millimetres' ? 'selected' : ''}>Millimetres (mm)</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Rate per Sq. Ft. (Auto-Fetched)</label>
                      <input class="form-control tabular-nums" readonly value="${formatINR(autoRate)}">
                      <span class="field-hint">To modify this rate, edit in <a style="color:var(--blue-600);font-weight:600;cursor:pointer;text-decoration:underline" onclick="ApexApp.navigate('admin-pricing')">Pricing Management</a></span>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Width (${unitShort(draft.unit)}) <span class="req">*</span></label>
                      <input id="gc-w-input" type="number" step="any" min="0" class="form-control ${showErr('width') ? 'error' : ''}" value="${esc(draft.width)}" onfocus="ApexPublic.touchGlassField('width')" oninput="ApexPublic.updateGlassNumeric('width', this.value)">
                      <span id="err-gc-width" class="field-error" style="${showErr('width') ? '' : 'display:none'}">${errors.width || ''}</span>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Height (${unitShort(draft.unit)}) <span class="req">*</span></label>
                      <input id="gc-h-input" type="number" step="any" min="0" class="form-control ${showErr('height') ? 'error' : ''}" value="${esc(draft.height)}" onfocus="ApexPublic.touchGlassField('height')" oninput="ApexPublic.updateGlassNumeric('height', this.value)">
                      <span id="err-gc-height" class="field-error" style="${showErr('height') ? '' : 'display:none'}">${errors.height || ''}</span>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Quantity (Pieces) <span class="req">*</span></label>
                      <input id="gc-q-input" type="number" step="1" min="0" class="form-control ${showErr('quantity') ? 'error' : ''}" value="${esc(draft.quantity)}" onfocus="ApexPublic.touchGlassField('quantity')" oninput="ApexPublic.updateGlassNumeric('quantity', this.value)">
                      <span id="err-gc-qty" class="field-error" style="${showErr('quantity') ? '' : 'display:none'}">${errors.quantity || ''}</span>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Additional Charges (₹, optional)</label>
                      <input id="gc-ex-input" type="number" step="any" min="0" class="form-control ${showErr('additionalCharges') ? 'error' : ''}" value="${esc(draft.additionalCharges)}" onfocus="ApexPublic.touchGlassField('additionalCharges')" oninput="ApexPublic.updateGlassNumeric('additionalCharges', this.value)">
                      <span id="err-gc-extra" class="field-error" style="${showErr('additionalCharges') ? '' : 'display:none'}">${errors.additionalCharges || ''}</span>
                      ${!showErr('additionalCharges') ? '<span class="field-hint">E.g. polishing, cutouts, beveling</span>' : ''}
                    </div>
                    <div class="form-group">
                      <label class="form-label">Discount (₹, optional)</label>
                      <input id="gc-di-input" type="number" step="any" min="0" class="form-control ${showErr('discount') ? 'error' : ''}" value="${esc(draft.discount)}" onfocus="ApexPublic.touchGlassField('discount')" oninput="ApexPublic.updateGlassNumeric('discount', this.value)">
                      <span id="err-gc-disc" class="field-error" style="${showErr('discount') ? '' : 'display:none'}">${errors.discount || ''}</span>
                    </div>
                  </div>

                  <div class="flex-gap mt-24">
                    <button id="gc-add-btn" class="btn btn-primary" onclick="ApexPublic.addOrSaveGlassItem()">
                      ${draft.editingIndex != null ? 'Save Item Changes' : '+ Add Another Item to Estimate'}
                    </button>
                    ${draft.editingIndex != null ? `<button class="btn btn-outline" onclick="ApexPublic.cancelGlassEdit()">Cancel Edit</button>` : ''}
                  </div>
                </div>
              </div>

              ${items.length ? `
                <div class="card">
                  <div class="card-header">
                    <span class="card-title">Added Glass Items (${items.length})</span>
                    <span class="fw-700 tabular-nums">Items Total: ${formatINR(listTotal)}</span>
                  </div>
                  <div class="table-wrap" style="border:none;border-radius:0">
                    <table class="data-table">
                      <thead>
                        <tr>
                          <th>Product &amp; Thickness</th>
                          <th>Dimensions</th>
                          <th>Qty</th>
                          <th>Total Area</th>
                          <th>Rate</th>
                          <th>Final Amount</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${items.map((it, idx) => `
                          <tr>
                            <td><strong>${esc(it.name)}</strong><div class="text-xs text-muted">${esc(it.thickness)}</div></td>
                            <td class="tabular-nums">${it.width} &times; ${it.height} ${unitShort(it.unit)}</td>
                            <td class="tabular-nums">${it.quantity}</td>
                            <td class="tabular-nums">${it.totalArea} sq.ft.</td>
                            <td class="tabular-nums">${formatINR(it.rate)}</td>
                            <td class="tabular-nums fw-700">${formatINR(it.finalAmount)}</td>
                            <td>
                              <div class="flex-gap">
                                <button class="btn btn-outline btn-sm" onclick="ApexPublic.editGlassItem(${idx})">Edit</button>
                                <button class="btn btn-danger btn-sm" onclick="ApexPublic.removeGlassItem(${idx})">Remove</button>
                              </div>
                            </td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="summary-box" id="glass-calc-summary">
              ${buildGlassSummaryInner(selProd, draft, w, h, qty, extra, disc, autoRate, calc, finalCurrent, hasErrors, items, listTotal)}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildGlassSummaryInner(selProd, draft, w, h, qty, extra, disc, autoRate, calc, finalCurrent, hasErrors, items, listTotal) {
    return `
      <div class="text-xs fw-700" style="color:#93C5FD;letter-spacing:0.06em;text-transform:uppercase">Live Calculation Summary</div>
      <div class="mt-8 mb-16" style="font-size:1.15rem;font-weight:700">${esc(selProd.name)}</div>

      <div class="summary-line"><span>Selected Thickness</span><strong>${esc(draft.thickness)}</strong></div>
      <div class="summary-line"><span>Dimensions</span><strong class="tabular-nums">${hasErrors ? '—' : `${w} × ${h} ${unitShort(draft.unit)}`}</strong></div>
      <div class="summary-line"><span>Quantity</span><strong class="tabular-nums">${hasErrors ? '—' : qty}</strong></div>
      <div class="summary-line"><span>Area per Piece</span><strong class="tabular-nums">${calc.areaPerPiece} sq. ft.</strong></div>
      <div class="summary-line"><span>Total Glass Area</span><strong class="tabular-nums">${calc.totalArea} sq. ft.</strong></div>
      <div class="summary-line"><span>Rate per Sq. Ft.</span><strong class="tabular-nums">${formatINR(autoRate)}</strong></div>
      <div class="summary-line"><span>Subtotal (Area &times; Rate)</span><strong class="tabular-nums">${formatINR(calc.basePrice)}</strong></div>
      <div class="summary-line"><span>Additional Charges</span><strong class="tabular-nums">+ ${formatINR(Math.max(0, extra))}</strong></div>
      <div class="summary-line"><span>Discount</span><strong class="tabular-nums">- ${formatINR(Math.max(0, disc))}</strong></div>
      <div class="summary-line total"><span>Current Item Total</span><span class="tabular-nums">${formatINR(finalCurrent)}</span></div>

      ${items.length ? `
        <div class="summary-line" style="border-top:1px dashed rgba(255,255,255,0.2);margin-top:10px;padding-top:12px">
          <span>Queued List (${items.length} item${items.length > 1 ? 's' : ''})</span>
          <strong class="tabular-nums" style="color:#93C5FD">${formatINR(listTotal)}</strong>
        </div>
      ` : ''}

      <button class="btn btn-accent btn-lg mt-16" style="width:100%" onclick="ApexPublic.transferGlassToQuotation()">
        Generate Quotation &rarr;
      </button>
      <p class="text-xs mt-12" style="color:#94A3B8">Illustrative Price – Actual Price May Vary. Transfers active calculation &amp; queued items into the Combined Quotation Generator.</p>
    `;
  }

  function touchGlassField(key) {
    const draft = ApexApp.ui.glassCalcDraft;
    draft.touched = draft.touched || {};
    draft.touched[key] = true;
    updateGlassNumeric(key, draft[key]);
  }

  function updateGlassNumeric(key, value) {
    const draft = ApexApp.ui.glassCalcDraft;
    draft.touched = draft.touched || {};
    draft.touched[key] = true;
    draft[key] = value;

    const glassProducts = ApexApp.state.products.filter((p) => p.mainCategory === 'Glass Products' && p.status === 'Active');
    const selProd = glassProducts.find((p) => p.id === draft.productId) || glassProducts[0];
    const autoRate = getProductThicknessPrice(selProd, draft.thickness);

    const w = Number(draft.width);
    const h = Number(draft.height);
    const qty = Number(draft.quantity);
    const extra = Number(draft.additionalCharges || 0);
    const disc = Number(draft.discount || 0);

    const errors = {
      width: (!Number.isFinite(w) || w <= 0) ? 'Enter a valid width greater than 0.' : '',
      height: (!Number.isFinite(h) || h <= 0) ? 'Enter a valid height greater than 0.' : '',
      quantity: (!Number.isInteger(qty) || qty <= 0) ? 'Enter a whole quantity of 1 or more.' : '',
      additionalCharges: (extra < 0) ? 'Additional charges cannot be negative.' : '',
      discount: (disc < 0) ? 'Discount cannot be negative.' : ''
    };
    const showErr = (k) => (draft.submitted || draft.touched[k]) ? errors[k] : '';
    const hasErrors = Object.values(errors).some(Boolean);
    const calc = hasErrors
      ? { areaPerPiece: 0, totalArea: 0, basePrice: 0 }
      : calculateGlassItem({ width: w, height: h, unit: draft.unit, quantity: qty, ratePerSqFt: autoRate });
    const finalCurrent = Math.max(0, calc.basePrice + (extra > 0 ? extra : 0) - (disc > 0 ? disc : 0));
    const items = ApexApp.ui.glassCalcItems;
    const listTotal = items.reduce((s, it) => s + Number(it.finalAmount || 0), 0);

    const map = [
      ['gc-w-input', 'err-gc-width', showErr('width')],
      ['gc-h-input', 'err-gc-height', showErr('height')],
      ['gc-q-input', 'err-gc-qty', showErr('quantity')],
      ['gc-ex-input', 'err-gc-extra', showErr('additionalCharges')],
      ['gc-di-input', 'err-gc-disc', showErr('discount')]
    ];
    map.forEach(([inId, errId, msg]) => {
      const inp = document.getElementById(inId);
      const err = document.getElementById(errId);
      if (inp) inp.classList.toggle('error', Boolean(msg));
      if (err) {
        err.textContent = msg;
        err.style.display = msg ? '' : 'none';
      }
    });

    const sumBox = document.getElementById('glass-calc-summary');
    if (sumBox && selProd) {
      sumBox.innerHTML = buildGlassSummaryInner(selProd, draft, w, h, qty, extra, disc, autoRate, calc, finalCurrent, hasErrors, items, listTotal);
    }
  }

  function updateGlassDraft(key, value, resetThickness = false) {
    const d = ApexApp.ui.glassCalcDraft;
    d[key] = value;
    if (resetThickness) {
      const p = ApexApp.state.products.find((pr) => pr.id === value);
      d.thickness = p ? (p.defaultThickness || (p.thicknesses[0] && p.thicknesses[0].label) || '') : '';
    }
    ApexApp.render();
  }

  function addOrSaveGlassItem() {
    const d = ApexApp.ui.glassCalcDraft;
    const w = Number(d.width);
    const h = Number(d.height);
    const qty = Number(d.quantity);
    const extraCheck = Number(d.additionalCharges || 0);
    const discCheck = Number(d.discount || 0);
    if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0 || !Number.isInteger(qty) || qty <= 0 || extraCheck < 0 || discCheck < 0) {
      d.submitted = true;
      showToast('Please enter valid width, height, and quantity.', 'error');
      ApexApp.render();
      return;
    }
    const p = ApexApp.state.products.find((pr) => pr.id === d.productId);
    if (!p) return;
    const rate = getProductThicknessPrice(p, d.thickness);
    const calc = calculateGlassItem({ width: d.width, height: d.height, unit: d.unit, quantity: d.quantity, ratePerSqFt: rate });
    const extra = Math.max(0, Number(d.additionalCharges || 0));
    const disc = Math.max(0, Number(d.discount || 0));
    const finalAmount = Math.max(0, calc.basePrice + extra - disc);

    const item = {
      productId: p.id,
      name: p.name,
      thickness: d.thickness,
      width: Number(d.width),
      height: Number(d.height),
      unit: d.unit,
      quantity: Number(d.quantity),
      areaPerPiece: calc.areaPerPiece,
      totalArea: calc.totalArea,
      rate,
      additionalCharges: extra,
      discount: disc,
      finalAmount
    };

    if (d.editingIndex != null) {
      ApexApp.ui.glassCalcItems[d.editingIndex] = item;
      d.editingIndex = null;
      showToast('Glass item updated.', 'success');
    } else {
      ApexApp.ui.glassCalcItems.push(item);
      showToast(`${p.name} added to Glass estimate list.`, 'success');
    }
    ApexApp.render();
  }

  function editGlassItem(idx) {
    const it = ApexApp.ui.glassCalcItems[idx];
    if (!it) return;
    ApexApp.ui.glassCalcDraft = {
      productId: it.productId,
      thickness: it.thickness,
      width: String(it.width),
      height: String(it.height),
      unit: it.unit,
      quantity: String(it.quantity),
      additionalCharges: String(it.additionalCharges),
      discount: String(it.discount),
      editingIndex: idx
    };
    ApexApp.render();
  }

  function cancelGlassEdit() {
    ApexApp.ui.glassCalcDraft.editingIndex = null;
    ApexApp.render();
  }

  function removeGlassItem(idx) {
    ApexApp.ui.glassCalcItems.splice(idx, 1);
    showToast('Item removed.', 'info');
    ApexApp.render();
  }

  function resetGlassCalculator() {
    const first = ApexApp.state.products.find((p) => p.mainCategory === 'Glass Products' && p.status === 'Active');
    ApexApp.ui.glassCalcDraft = {
      productId: first ? first.id : '',
      thickness: first ? first.defaultThickness : '',
      width: '0',
      height: '0',
      unit: 'Feet',
      quantity: '0',
      additionalCharges: '0',
      discount: '0',
      editingIndex: null,
      touched: {},
      submitted: false
    };
    ApexApp.ui.glassCalcItems = [];
    showToast('Glass calculator reset.', 'info');
    ApexApp.render();
  }

  function transferGlassToQuotation() {
    const items = ApexApp.ui.glassCalcItems.slice();
    if (!items.length) {
      const d = ApexApp.ui.glassCalcDraft;
      if (Number(d.width) > 0 && Number(d.height) > 0 && Number(d.quantity) > 0) {
        addOrSaveGlassItem();
      } else {
        d.submitted = true;
        showToast('Enter valid dimensions before generating quotation.', 'error');
        ApexApp.render();
        return;
      }
    }
    const sourceItems = ApexApp.ui.glassCalcItems;
    sourceItems.forEach((it) => {
      ApexApp.ui.quotationDraft.items.push({
        id: 'QI-' + Date.now() + Math.floor(Math.random() * 1000),
        productId: it.productId,
        category: 'Glass Products',
        name: it.name,
        description: `${it.thickness} (${it.width}×${it.height} ${unitShort(it.unit)} × ${it.quantity} pcs)${it.additionalCharges ? ` + Addl ₹${it.additionalCharges}` : ''}`,
        thickness: it.thickness,
        width: it.width,
        height: it.height,
        length: 0,
        unit: it.unit,
        quantity: it.quantity,
        measureQty: it.totalArea,
        measureUnit: 'sq. ft.',
        autoPrice: it.rate,
        unitPrice: it.rate,
        isOverridden: false,
        total: it.finalAmount
      });
    });
    showToast(`Transferred ${sourceItems.length} glass item(s) to Combined Quotation Generator.`, 'success');
    ApexApp.navigate('admin-quotation-edit');
  }

  // =========================================================================
  // PAGE 5: ALUMINIUM PRICE CALCULATOR (ADMIN & CRM PORTAL)
  // =========================================================================
  function renderAluminiumCalculator(isAdminContext = true) {
    const aluProducts = ApexApp.state.products.filter((p) => p.mainCategory === 'Aluminium Sections' && p.status === 'Active');
    const draft = ApexApp.ui.aluCalcDraft;
    if (!draft.productId && aluProducts.length) {
      draft.productId = aluProducts[0].id;
      draft.sectionType = aluProducts[0].defaultThickness || (aluProducts[0].thicknesses[0] && aluProducts[0].thicknesses[0].label) || '';
    }
    const selProd = aluProducts.find((p) => p.id === draft.productId) || aluProducts[0];
    const sectionTypes = selProd ? (selProd.thicknesses || []) : [];
    if (selProd && !sectionTypes.some((t) => t.label === draft.sectionType)) {
      draft.sectionType = selProd.defaultThickness || (sectionTypes[0] && sectionTypes[0].label) || '';
    }
    const autoRate = getProductThicknessPrice(selProd, draft.sectionType);

    draft.touched = draft.touched || {};
    const errors = {};
    const len = Number(draft.length);
    const qty = Number(draft.quantity);
    const extra = Number(draft.additionalCharges || 0);
    const disc = Number(draft.discount || 0);

    if (!Number.isFinite(len) || len <= 0) errors.length = 'Enter a valid length greater than 0.';
    if (!Number.isInteger(qty) || qty <= 0) errors.quantity = 'Enter a whole quantity of 1 or more.';
    if (extra < 0) errors.additionalCharges = 'Additional charges cannot be negative.';
    if (disc < 0) errors.discount = 'Discount cannot be negative.';

    const showErr = (k) => Boolean(errors[k] && (draft.submitted || draft.touched[k]));
    const hasErrors = Object.keys(errors).length > 0;
    const calc = hasErrors
      ? { lengthPerPiece: 0, totalLength: 0, basePrice: 0 }
      : calculateAluminiumItem({ length: len, unit: draft.unit, quantity: qty, ratePerRunFt: autoRate });

    const finalCurrent = Math.max(0, calc.basePrice + (extra > 0 ? extra : 0) - (disc > 0 ? disc : 0));
    const items = ApexApp.ui.aluCalcItems;
    const listTotal = items.reduce((s, it) => s + Number(it.finalAmount || 0), 0);

    return `
      <section class="${isAdminContext ? '' : 'section-sm'}">
        <div class="${isAdminContext ? '' : 'container'}">
          <div class="section-header mb-16">
            <div>
              <span class="section-eyebrow">Admin Estimator</span>
              <h1 class="section-title">Aluminium Price Calculator</h1>
              <p class="section-subtitle">Converts Feet, Inches, or Millimetres into total running feet for precision section cost estimation.</p>
            </div>
            <span class="illustrative-note">Illustrative Price – Actual Price May Vary.</span>
          </div>

          <div class="calc-layout">
            <div>
              <div class="card mb-24">
                <div class="card-header">
                  <span class="card-title">${draft.editingIndex != null ? 'Edit Aluminium Item #' + (draft.editingIndex + 1) : 'Configure Aluminium Section'}</span>
                  <button class="btn btn-outline btn-sm" onclick="ApexPublic.resetAluCalculator()">Reset Calculator</button>
                </div>
                <div class="card-body">
                  <div class="form-grid">
                    <div class="form-group">
                      <label class="form-label">Select Aluminium Product / Section <span class="req">*</span></label>
                      <select class="form-control" onchange="ApexPublic.updateAluDraft('productId', this.value, true)">
                        ${aluProducts.map((p) => `<option value="${esc(p.id)}" ${p.id === selProd.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Select Section Type <span class="req">*</span></label>
                      <select class="form-control" onchange="ApexPublic.updateAluDraft('sectionType', this.value)">
                        ${sectionTypes.map((t) => `<option value="${esc(t.label)}" ${t.label === draft.sectionType ? 'selected' : ''}>${esc(t.label)} (${formatINR(getEffectivePrice(t))}/running ft.)</option>`).join('')}
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Measurement Unit <span class="req">*</span></label>
                      <select class="form-control" onchange="ApexPublic.updateAluDraft('unit', this.value)">
                        <option value="Feet" ${draft.unit === 'Feet' ? 'selected' : ''}>Feet (ft)</option>
                        <option value="Inches" ${draft.unit === 'Inches' ? 'selected' : ''}>Inches (in)</option>
                        <option value="Millimetres" ${draft.unit === 'Millimetres' ? 'selected' : ''}>Millimetres (mm)</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Rate per Running Foot (Auto-Fetched)</label>
                      <input class="form-control tabular-nums" readonly value="${formatINR(autoRate)}">
                      <span class="field-hint">To modify this rate, edit in <a style="color:var(--blue-600);font-weight:600;cursor:pointer;text-decoration:underline" onclick="ApexApp.navigate('admin-pricing')">Pricing Management</a></span>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Length (${unitShort(draft.unit)}) <span class="req">*</span></label>
                      <input id="ac-l-input" type="number" step="any" min="0" class="form-control ${showErr('length') ? 'error' : ''}" value="${esc(draft.length)}" onfocus="ApexPublic.touchAluField('length')" oninput="ApexPublic.updateAluNumeric('length', this.value)">
                      <span id="err-ac-length" class="field-error" style="${showErr('length') ? '' : 'display:none'}">${errors.length || ''}</span>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Quantity (Bars / Lengths) <span class="req">*</span></label>
                      <input id="ac-q-input" type="number" step="1" min="0" class="form-control ${showErr('quantity') ? 'error' : ''}" value="${esc(draft.quantity)}" onfocus="ApexPublic.touchAluField('quantity')" oninput="ApexPublic.updateAluNumeric('quantity', this.value)">
                      <span id="err-ac-qty" class="field-error" style="${showErr('quantity') ? '' : 'display:none'}">${errors.quantity || ''}</span>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Additional Charges (₹, optional)</label>
                      <input id="ac-ex-input" type="number" step="any" min="0" class="form-control ${showErr('additionalCharges') ? 'error' : ''}" value="${esc(draft.additionalCharges)}" onfocus="ApexPublic.touchAluField('additionalCharges')" oninput="ApexPublic.updateAluNumeric('additionalCharges', this.value)">
                      <span id="err-ac-extra" class="field-error" style="${showErr('additionalCharges') ? '' : 'display:none'}">${errors.additionalCharges || ''}</span>
                      ${!showErr('additionalCharges') ? '<span class="field-hint">E.g. powder coating, corner cleats</span>' : ''}
                    </div>
                    <div class="form-group">
                      <label class="form-label">Discount (₹, optional)</label>
                      <input id="ac-di-input" type="number" step="any" min="0" class="form-control ${showErr('discount') ? 'error' : ''}" value="${esc(draft.discount)}" onfocus="ApexPublic.touchAluField('discount')" oninput="ApexPublic.updateAluNumeric('discount', this.value)">
                      <span id="err-ac-disc" class="field-error" style="${showErr('discount') ? '' : 'display:none'}">${errors.discount || ''}</span>
                    </div>
                  </div>

                  <div class="flex-gap mt-24">
                    <button id="ac-add-btn" class="btn btn-primary" onclick="ApexPublic.addOrSaveAluItem()">
                      ${draft.editingIndex != null ? 'Save Item Changes' : '+ Add Another Item to Estimate'}
                    </button>
                    ${draft.editingIndex != null ? `<button class="btn btn-outline" onclick="ApexPublic.cancelAluEdit()">Cancel Edit</button>` : ''}
                  </div>
                </div>
              </div>

              ${items.length ? `
                <div class="card">
                  <div class="card-header">
                    <span class="card-title">Added Aluminium Items (${items.length})</span>
                    <span class="fw-700 tabular-nums">Items Total: ${formatINR(listTotal)}</span>
                  </div>
                  <div class="table-wrap" style="border:none;border-radius:0">
                    <table class="data-table">
                      <thead>
                        <tr>
                          <th>Section &amp; Type</th>
                          <th>Length</th>
                          <th>Qty</th>
                          <th>Running Length</th>
                          <th>Rate</th>
                          <th>Final Amount</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${items.map((it, idx) => `
                          <tr>
                            <td><strong>${esc(it.name)}</strong><div class="text-xs text-muted">${esc(it.sectionType)}</div></td>
                            <td class="tabular-nums">${it.length} ${unitShort(it.unit)}</td>
                            <td class="tabular-nums">${it.quantity}</td>
                            <td class="tabular-nums">${it.totalLength} r.ft.</td>
                            <td class="tabular-nums">${formatINR(it.rate)}</td>
                            <td class="tabular-nums fw-700">${formatINR(it.finalAmount)}</td>
                            <td>
                              <div class="flex-gap">
                                <button class="btn btn-outline btn-sm" onclick="ApexPublic.editAluItem(${idx})">Edit</button>
                                <button class="btn btn-danger btn-sm" onclick="ApexPublic.removeAluItem(${idx})">Remove</button>
                              </div>
                            </td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="summary-box" id="alu-calc-summary">
              ${buildAluSummaryInner(selProd, draft, len, qty, extra, disc, autoRate, calc, finalCurrent, hasErrors, items, listTotal)}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildAluSummaryInner(selProd, draft, len, qty, extra, disc, autoRate, calc, finalCurrent, hasErrors, items, listTotal) {
    return `
      <div class="text-xs fw-700" style="color:#93C5FD;letter-spacing:0.06em;text-transform:uppercase">Live Calculation Summary</div>
      <div class="mt-8 mb-16" style="font-size:1.15rem;font-weight:700">${esc(selProd.name)}</div>

      <div class="summary-line"><span>Section Type</span><strong>${esc(draft.sectionType)}</strong></div>
      <div class="summary-line"><span>Length per Piece</span><strong class="tabular-nums">${hasErrors ? '—' : `${len} ${unitShort(draft.unit)} (${calc.lengthPerPiece} ft)`}</strong></div>
      <div class="summary-line"><span>Quantity</span><strong class="tabular-nums">${hasErrors ? '—' : qty}</strong></div>
      <div class="summary-line"><span>Total Running Length</span><strong class="tabular-nums">${calc.totalLength} running ft.</strong></div>
      <div class="summary-line"><span>Price per Running Ft.</span><strong class="tabular-nums">${formatINR(autoRate)}</strong></div>
      <div class="summary-line"><span>Subtotal (Length &times; Rate)</span><strong class="tabular-nums">${formatINR(calc.basePrice)}</strong></div>
      <div class="summary-line"><span>Additional Charges</span><strong class="tabular-nums">+ ${formatINR(Math.max(0, extra))}</strong></div>
      <div class="summary-line"><span>Discount</span><strong class="tabular-nums">- ${formatINR(Math.max(0, disc))}</strong></div>
      <div class="summary-line total"><span>Current Item Total</span><span class="tabular-nums">${formatINR(finalCurrent)}</span></div>

      ${items.length ? `
        <div class="summary-line" style="border-top:1px dashed rgba(255,255,255,0.2);margin-top:10px;padding-top:12px">
          <span>Queued List (${items.length} item${items.length > 1 ? 's' : ''})</span>
          <strong class="tabular-nums" style="color:#93C5FD">${formatINR(listTotal)}</strong>
        </div>
      ` : ''}

      <button class="btn btn-accent btn-lg mt-16" style="width:100%" onclick="ApexPublic.transferAluToQuotation()">
        Generate Quotation &rarr;
      </button>
      <p class="text-xs mt-12" style="color:#94A3B8">Illustrative Price – Actual Price May Vary. Transfers active calculation &amp; queued items into the Combined Quotation Generator.</p>
    `;
  }

  function touchAluField(key) {
    const draft = ApexApp.ui.aluCalcDraft;
    draft.touched = draft.touched || {};
    draft.touched[key] = true;
    updateAluNumeric(key, draft[key]);
  }

  function updateAluNumeric(key, value) {
    const draft = ApexApp.ui.aluCalcDraft;
    draft.touched = draft.touched || {};
    draft.touched[key] = true;
    draft[key] = value;

    const aluProducts = ApexApp.state.products.filter((p) => p.mainCategory === 'Aluminium Sections' && p.status === 'Active');
    const selProd = aluProducts.find((p) => p.id === draft.productId) || aluProducts[0];
    const autoRate = getProductThicknessPrice(selProd, draft.sectionType);

    const len = Number(draft.length);
    const qty = Number(draft.quantity);
    const extra = Number(draft.additionalCharges || 0);
    const disc = Number(draft.discount || 0);

    const errors = {
      length: (!Number.isFinite(len) || len <= 0) ? 'Enter a valid length greater than 0.' : '',
      quantity: (!Number.isInteger(qty) || qty <= 0) ? 'Enter a whole quantity of 1 or more.' : '',
      additionalCharges: (extra < 0) ? 'Additional charges cannot be negative.' : '',
      discount: (disc < 0) ? 'Discount cannot be negative.' : ''
    };
    const showErr = (k) => (draft.submitted || draft.touched[k]) ? errors[k] : '';
    const hasErrors = Object.values(errors).some(Boolean);
    const calc = hasErrors
      ? { lengthPerPiece: 0, totalLength: 0, basePrice: 0 }
      : calculateAluminiumItem({ length: len, unit: draft.unit, quantity: qty, ratePerRunFt: autoRate });
    const finalCurrent = Math.max(0, calc.basePrice + (extra > 0 ? extra : 0) - (disc > 0 ? disc : 0));
    const items = ApexApp.ui.aluCalcItems;
    const listTotal = items.reduce((s, it) => s + Number(it.finalAmount || 0), 0);

    const map = [
      ['ac-l-input', 'err-ac-length', showErr('length')],
      ['ac-q-input', 'err-ac-qty', showErr('quantity')],
      ['ac-ex-input', 'err-ac-extra', showErr('additionalCharges')],
      ['ac-di-input', 'err-ac-disc', showErr('discount')]
    ];
    map.forEach(([inId, errId, msg]) => {
      const inp = document.getElementById(inId);
      const err = document.getElementById(errId);
      if (inp) inp.classList.toggle('error', Boolean(msg));
      if (err) {
        err.textContent = msg;
        err.style.display = msg ? '' : 'none';
      }
    });

    const sumBox = document.getElementById('alu-calc-summary');
    if (sumBox && selProd) {
      sumBox.innerHTML = buildAluSummaryInner(selProd, draft, len, qty, extra, disc, autoRate, calc, finalCurrent, hasErrors, items, listTotal);
    }
  }

  function updateAluDraft(key, value, resetType = false) {
    const d = ApexApp.ui.aluCalcDraft;
    d[key] = value;
    if (resetType) {
      const p = ApexApp.state.products.find((pr) => pr.id === value);
      d.sectionType = p ? (p.defaultThickness || (p.thicknesses[0] && p.thicknesses[0].label) || '') : '';
    }
    ApexApp.render();
  }

  function addOrSaveAluItem() {
    const d = ApexApp.ui.aluCalcDraft;
    const len = Number(d.length);
    const qty = Number(d.quantity);
    const extraCheck = Number(d.additionalCharges || 0);
    const discCheck = Number(d.discount || 0);
    if (!Number.isFinite(len) || len <= 0 || !Number.isInteger(qty) || qty <= 0 || extraCheck < 0 || discCheck < 0) {
      d.submitted = true;
      showToast('Please enter valid length and quantity.', 'error');
      ApexApp.render();
      return;
    }
    const p = ApexApp.state.products.find((pr) => pr.id === d.productId);
    if (!p) return;
    const rate = getProductThicknessPrice(p, d.sectionType);
    const calc = calculateAluminiumItem({ length: d.length, unit: d.unit, quantity: d.quantity, ratePerRunFt: rate });
    const extra = Math.max(0, Number(d.additionalCharges || 0));
    const disc = Math.max(0, Number(d.discount || 0));
    const finalAmount = Math.max(0, calc.basePrice + extra - disc);

    const item = {
      productId: p.id,
      name: p.name,
      sectionType: d.sectionType,
      length: Number(d.length),
      unit: d.unit,
      quantity: Number(d.quantity),
      totalLength: calc.totalLength,
      rate,
      additionalCharges: extra,
      discount: disc,
      finalAmount
    };

    if (d.editingIndex != null) {
      ApexApp.ui.aluCalcItems[d.editingIndex] = item;
      d.editingIndex = null;
      showToast('Aluminium item updated.', 'success');
    } else {
      ApexApp.ui.aluCalcItems.push(item);
      showToast(`${p.name} added to Aluminium estimate list.`, 'success');
    }
    ApexApp.render();
  }

  function editAluItem(idx) {
    const it = ApexApp.ui.aluCalcItems[idx];
    if (!it) return;
    ApexApp.ui.aluCalcDraft = {
      productId: it.productId,
      sectionType: it.sectionType,
      length: String(it.length),
      unit: it.unit,
      quantity: String(it.quantity),
      additionalCharges: String(it.additionalCharges),
      discount: String(it.discount),
      editingIndex: idx
    };
    ApexApp.render();
  }

  function cancelAluEdit() {
    ApexApp.ui.aluCalcDraft.editingIndex = null;
    ApexApp.render();
  }

  function removeAluItem(idx) {
    ApexApp.ui.aluCalcItems.splice(idx, 1);
    showToast('Item removed.', 'info');
    ApexApp.render();
  }

  function resetAluCalculator() {
    const first = ApexApp.state.products.find((p) => p.mainCategory === 'Aluminium Sections' && p.status === 'Active');
    ApexApp.ui.aluCalcDraft = {
      productId: first ? first.id : '',
      sectionType: first ? first.defaultThickness : '',
      length: '0',
      unit: 'Feet',
      quantity: '0',
      additionalCharges: '0',
      discount: '0',
      editingIndex: null,
      touched: {},
      submitted: false
    };
    ApexApp.ui.aluCalcItems = [];
    showToast('Aluminium calculator reset.', 'info');
    ApexApp.render();
  }

  function transferAluToQuotation() {
    const items = ApexApp.ui.aluCalcItems.slice();
    if (!items.length) {
      const d = ApexApp.ui.aluCalcDraft;
      if (Number(d.length) > 0 && Number(d.quantity) > 0) {
        addOrSaveAluItem();
      } else {
        d.submitted = true;
        showToast('Enter valid length and quantity before generating quotation.', 'error');
        ApexApp.render();
        return;
      }
    }
    const sourceItems = ApexApp.ui.aluCalcItems;
    sourceItems.forEach((it) => {
      ApexApp.ui.quotationDraft.items.push({
        id: 'QI-' + Date.now() + Math.floor(Math.random() * 1000),
        productId: it.productId,
        category: 'Aluminium Sections',
        name: it.name,
        description: `${it.sectionType} (${it.length} ${unitShort(it.unit)} × ${it.quantity} bars)${it.additionalCharges ? ` + Addl ₹${it.additionalCharges}` : ''}`,
        thickness: it.sectionType,
        width: 0,
        height: 0,
        length: it.length,
        unit: it.unit,
        quantity: it.quantity,
        measureQty: it.totalLength,
        measureUnit: 'running ft.',
        autoPrice: it.rate,
        unitPrice: it.rate,
        isOverridden: false,
        total: it.finalAmount
      });
    });
    showToast(`Transferred ${sourceItems.length} aluminium item(s) to Combined Quotation Generator.`, 'success');
    ApexApp.navigate('admin-quotation-edit');
  }

  // =========================================================================
  // PAGE 9: ABOUT US
  // =========================================================================
  function renderAbout() {
    return `
      <section class="section-sm">
        <div class="container">
          <div class="mb-12">
            <button class="btn btn-outline btn-sm" onclick="ApexApp.goBack('home')">&larr; Back</button>
          </div>
          <div class="section-header mb-24">
            <div>
              <span class="section-eyebrow">About Our Company</span>
              <h1 class="section-title">Crafting Modern Architectural Spaces Since 2011</h1>
              <p class="section-subtitle">Precision glass processing and custom aluminium fabrication engineered for longevity, acoustic comfort, and refined aesthetics.</p>
            </div>
          </div>

          <div class="card mb-24">
            <div class="card-body" style="padding:28px">
              <div class="product-detail-grid" style="align-items:center">
                <div>
                  <img src="${IMG.aboutWorkshop}" alt="Siddeshwari Glass and Aluminium Fabrication Facility" style="border-radius:8px;width:100%;height:360px;object-fit:cover">
                </div>
                <div>
                  <h2 class="card-title mb-12" style="font-size:1.35rem">Company Introduction &amp; History</h2>
                  <p class="text-secondary mb-12">
                    Founded in Ahmedabad in 2011, <strong>${esc(ApexApp.state.settings.companyName)}</strong> has evolved from a specialised glass trading house into an integrated architectural glass and aluminium fabrication partner.
                  </p>
                  <p class="text-secondary mb-16">
                    With a dedicated 14,000 sq. ft. processing unit equipped with CNC aluminium miter saws, edge-polishing lines, and quality testing benches, we deliver reliable turn-key execution for residences, corporate offices, showrooms, and industrial facilities.
                  </p>
                  <div class="grid-2" style="gap:12px">
                    <div class="stat-card"><div class="stat-label">Industry Experience</div><div class="stat-value">15+ Years</div></div>
                    <div class="stat-card"><div class="stat-label">Projects Delivered</div><div class="stat-value">650+ Sites</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid-2 mb-24">
            <div class="card"><div class="card-body">
              <span class="badge badge-navy mb-12">Our Mission</span>
              <h3 class="card-title mb-8">Transparent Precision in Every Square Foot</h3>
              <p class="text-sm text-secondary">To deliver certified glass and aluminium systems with accurate upfront estimation, superior hardware integration, and punctual site handover.</p>
            </div></div>
            <div class="card"><div class="card-body">
              <span class="badge badge-navy mb-12">Our Vision</span>
              <h3 class="card-title mb-8">Preferred Architectural Glazing Partner</h3>
              <p class="text-sm text-secondary">To set the regional benchmark for sustainable, energy-efficient facades, modern workspaces, and bespoke residential glazing.</p>
            </div></div>
          </div>

          <div class="grid-3">
            <div class="feature-card">
              <h3 class="card-title mb-8">Quality Assurance</h3>
              <p class="text-sm text-secondary">Every glass batch is checked for optical clarity, thickness tolerance, and edge finish; aluminium sections use certified 6063-T5/T6 alloy profiles.</p>
            </div>
            <div class="feature-card">
              <h3 class="card-title mb-8">Our Expertise</h3>
              <p class="text-sm text-secondary">Structural curtain walls, acoustic toughened partitions, thermal-break windows, frameless shower enclosures, and custom fabrication.</p>
            </div>
            <div class="feature-card">
              <h3 class="card-title mb-8">Commitment to Quality</h3>
              <p class="text-sm text-secondary">Site verification prior to fabrication, branded SS-304 hardware, EPDM weather-sealing, and dedicated post-installation support.</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // PAGE 10: CONTACT US
  // =========================================================================
  function renderContact() {
    const s = ApexApp.state.settings;
    const subj = ApexApp.ui.contactSubject || '';
    const waUrl = `https://wa.me/${esc(s.whatsapp)}?text=${encodeURIComponent('Hello, I would like to discuss a Glass & Aluminium requirement.')}`;

    return `
      <section class="section-sm">
        <div class="container">
          <div class="mb-12">
            <button class="btn btn-outline btn-sm" onclick="ApexApp.goBack('home')">&larr; Back</button>
          </div>
          <div class="section-header mb-24">
            <div>
              <span class="section-eyebrow">Contact Us</span>
              <h1 class="section-title">Request a Site Visit or Consultation</h1>
              <p class="section-subtitle">Share your dimensions or project requirements and our technical team will respond promptly.</p>
            </div>
          </div>

          <div class="contact-grid">
            <div class="card">
              <div class="card-header"><span class="card-title">Send Us a Message</span></div>
              <div class="card-body">
                <form onsubmit="ApexPublic.submitContactForm(event)">
                  <div class="form-grid">
                    <div class="form-group">
                      <label class="form-label">Customer Name <span class="req">*</span></label>
                      <input class="form-control" id="c-name" required placeholder="Your full name">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Mobile Number <span class="req">*</span></label>
                      <input class="form-control" id="c-mobile" required pattern="[0-9+\\s-]{10,15}" placeholder="10-digit mobile number">
                    </div>
                    <div class="form-group full">
                      <label class="form-label">Email Address <span class="req">*</span></label>
                      <input type="email" class="form-control" id="c-email" required placeholder="name@example.com">
                    </div>
                    <div class="form-group full">
                      <label class="form-label">Subject <span class="req">*</span></label>
                      <input class="form-control" id="c-subject" required value="${esc(subj)}" placeholder="E.g. Office Glass Partition / Sliding Window">
                    </div>
                    <div class="form-group full">
                      <label class="form-label">Message <span class="req">*</span></label>
                      <textarea class="form-control" id="c-message" rows="4" required placeholder="Describe approximate dimensions, location, and timeline..."></textarea>
                    </div>
                  </div>
                  <div class="flex-gap mt-16">
                    <button type="submit" class="btn btn-primary btn-lg">Submit Enquiry</button>
                    <a class="btn btn-whatsapp btn-lg" href="${waUrl}" target="_blank" rel="noopener">WhatsApp Direct</a>
                  </div>
                </form>
                <div id="contact-success-box" class="mt-16" style="display:none"></div>
              </div>
            </div>

            <div>
              <div class="card mb-24">
                <div class="card-body">
                  <h3 class="card-title mb-16">Direct Contact Details</h3>
                  <div class="mb-12"><div class="text-xs text-muted fw-700">BUSINESS ADDRESS</div><div class="text-sm fw-600">${esc(s.address)}</div></div>
                  <div class="mb-12"><div class="text-xs text-muted fw-700">MOBILE / PHONE</div><div class="text-sm fw-600">${esc(s.phone)}</div></div>
                  <div class="mb-12"><div class="text-xs text-muted fw-700">EMAIL ADDRESS</div><div class="text-sm fw-600">${esc(s.email)}</div></div>
                  <div class="mb-12"><div class="text-xs text-muted fw-700">BUSINESS HOURS</div><div class="text-sm fw-600" style="line-height:1.55">${formatBusinessHoursLines(s.businessHours)}</div></div>
                  <a class="btn btn-whatsapp btn-sm mt-8" href="${waUrl}" target="_blank" rel="noopener">Message on WhatsApp</a>
                </div>
              </div>

              <div class="card">
                <div class="card-body" style="text-align:center;padding:36px;background:var(--silver-100)">
                  <div class="badge badge-navy mb-12">Google Maps Location Placeholder</div>
                  <div class="fw-700 mb-8">${esc(s.companyName)}</div>
                  <p class="text-xs text-muted">SG Highway Industrial Estate, Ahmedabad, Gujarat 380054</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function submitContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const mobile = document.getElementById('c-mobile').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const subject = document.getElementById('c-subject').value.trim();
    const message = document.getElementById('c-message').value.trim();

    ApexApp.state.enquiries.unshift({
      id: 'ENQ-' + Date.now(),
      name,
      mobile,
      email,
      subject,
      message,
      date: new Date().toISOString().slice(0, 10)
    });
    ApexData.saveState(ApexApp.state);
    ApexApp.ui.contactSubject = '';

    const box = document.getElementById('contact-success-box');
    if (box) {
      box.style.display = 'block';
      box.innerHTML = `<div class="demo-banner" style="border-left-color:var(--success);background:var(--success-bg);color:var(--success)">
        <span><strong>Enquiry Received (Demo):</strong> Thank you, ${esc(name)}. Your enquiry has been recorded in the prototype system.</span>
      </div>`;
    }
    e.target.reset();
    showToast('Enquiry submitted successfully!', 'success');
  }

  global.ApexPublic = {
    renderPublicHeader,
    renderPublicFooter,
    toggleMobileMenu,
    filterProductsFromFooter,
    renderHome,
    renderProductsCatalogue,
    updateCatalogFilter,
    resetCatalogFilters,
    renderProductDetail,
    selectDetailThickness,
    enquireProduct,
    goCalculateProduct,
    renderProjectsGallery,
    updateProjectFilter,
    resetProjectFilters,
    renderProjectDetail,
    setProjectGalleryIdx,
    openProjectLightbox,
    contactForSimilar,
    renderGlassCalculator,
    updateGlassDraft,
    touchGlassField,
    updateGlassNumeric,
    addOrSaveGlassItem,
    editGlassItem,
    cancelAluEdit,
    cancelGlassEdit,
    removeGlassItem,
    resetGlassCalculator,
    transferGlassToQuotation,
    renderAluminiumCalculator,
    updateAluDraft,
    touchAluField,
    updateAluNumeric,
    addOrSaveAluItem,
    editAluItem,
    removeAluItem,
    resetAluCalculator,
    transferAluToQuotation,
    renderAbout,
    renderContact,
    submitContactForm
  };
})(window);
