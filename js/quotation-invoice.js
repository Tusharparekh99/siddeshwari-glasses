/* ==========================================================================
   SIDDESHWARI GLASS & ALUMINIUM - COMBINED QUOTATION, INVOICE & SHARING WORKFLOWS
   ========================================================================== */

(function (global) {
  const {
    esc, calculateGlassItem, calculateAluminiumItem, getProductThicknessPrice,
    unitShort, round2, showToast, openModal, closeModal, openWhatsAppShareDemo,
    openPdfDownloadDemo, copyText, statusBadge, logoSVG
  } = global.ApexUI;
  const { computeDocumentTotals, getInvoicePaymentSummary, formatINR, numberToWordsINR, saveState } = global.ApexData;

  function ensureQuotationDraft() {
    const d = ApexApp.ui.quotationDraft;
    if (!d.quotationNumber) {
      const nextNum = ApexApp.state.quotations.length + 1;
      d.quotationNumber = `QT-2026-${String(nextNum).padStart(3, '0')}`;
    }
    if (!d.date) d.date = new Date().toISOString().slice(0, 10);
    if (!d.validUntil) {
      const dt = new Date();
      dt.setDate(dt.getDate() + 15);
      d.validUntil = dt.toISOString().slice(0, 10);
    }
    return d;
  }

  function renderCombinedQuotationGenerator(isAdminContext = false) {
    const state = ApexApp.state;
    const d = ensureQuotationDraft();
    const canOverride = state.settings.currentRole === 'owner';
    const selectedCustomer = state.customers.find((c) => c.id === d.customerId) || null;
    const totals = computeDocumentTotals(d);
    const custSearch = (ApexApp.ui.quotCustomerSearch || '').toLowerCase();

    const matchingCustomers = state.customers.filter((c) => {
      if (!custSearch) return true;
      return `${c.id} ${c.name} ${c.mobile} ${c.city}`.toLowerCase().includes(custSearch);
    });

    const headerActions = `
      <div class="flex-gap">
        <button class="btn btn-outline btn-sm" onclick="ApexQuote.resetQuotationDraft()">New Blank Quotation</button>
        ${isAdminContext ? `<button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-quotations')">&larr; All Quotations</button>` : ''}
      </div>
    `;

    return `
      <section class="${isAdminContext ? '' : 'section-sm'}">
        <div class="${isAdminContext ? '' : 'container'}">
          <div class="section-header mb-16">
            <div>
              <span class="section-eyebrow">Quotation Builder</span>
              <h1 class="section-title">${d.editingId ? `Edit Quotation ${esc(d.quotationNumber)}` : 'Combined Quotation Generator'}</h1>
              <p class="section-subtitle">Combine multiple Glass Products, Aluminium Sections, and Custom Items in a single customer-linked quotation.</p>
            </div>
            ${headerActions}
          </div>

          <div class="calc-layout">
            <div>
              <!-- CUSTOMER SELECTION & DETAILS -->
              <div class="card mb-24">
                <div class="card-header">
                  <span class="card-title">1. Customer &amp; Quotation Details</span>
                  <button class="btn btn-primary btn-sm" onclick="ApexQuote.openQuickCustomerModal()">+ Register New Customer</button>
                </div>
                <div class="card-body">
                  <div class="form-grid mb-16">
                    <div class="form-group">
                      <label class="form-label">Search Existing Customer (Name / Mobile / ID)</label>
                      <div class="flex-gap">
                        <input data-focus-id="qt-cust-search" class="form-control" style="flex:1" placeholder="Search Rahul Patel, 9876543210, CUST-0001..."
                          value="${esc(ApexApp.ui.quotCustomerSearch || '')}"
                          oninput="ApexApp.ui.quotCustomerSearch = this.value; ApexApp.render();">
                        ${ApexApp.ui.quotCustomerSearch ? `<button type="button" class="btn btn-outline btn-sm" onclick="ApexApp.ui.quotCustomerSearch=''; ApexApp.render();">Reset</button>` : ''}
                      </div>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Select Registered Customer <span class="req">*</span></label>
                      <select class="form-control" onchange="ApexQuote.selectQuotationCustomer(this.value)">
                        <option value="">-- Select Registered Customer --</option>
                        ${matchingCustomers.map((c) => `
                          <option value="${esc(c.id)}" ${c.id === d.customerId ? 'selected' : ''}>
                            ${esc(c.id)} — ${esc(c.name)} (${esc(c.mobile)})
                          </option>
                        `).join('')}
                      </select>
                    </div>
                  </div>

                  ${selectedCustomer ? `
                    <div class="demo-banner mb-16" style="background:#F8FAFC;border-color:var(--silver-300);border-left-color:var(--navy-800)">
                      <div>
                        <strong>${esc(selectedCustomer.name)}</strong> (${esc(selectedCustomer.id)}) • ${esc(selectedCustomer.type)}<br>
                        <span class="text-xs text-muted">Mobile: ${esc(selectedCustomer.mobile)} | WhatsApp: ${esc(selectedCustomer.whatsapp || selectedCustomer.mobile)} | ${esc(selectedCustomer.address)}, ${esc(selectedCustomer.city)}</span>
                      </div>
                      <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-customer', { id: '${esc(selectedCustomer.id)}' })">View Profile</button>
                    </div>
                  ` : `
                    <div class="demo-banner mb-16" style="background:var(--warning-bg);border-color:var(--warning-border);border-left-color:var(--warning);color:var(--warning)">
                      <span>Select an existing customer or click <strong>+ Register New Customer</strong> to associate this quotation with a CRM profile.</span>
                    </div>
                  `}

                  <div class="form-grid">
                    <div class="form-group">
                      <label class="form-label">Quotation Number</label>
                      <input class="form-control" value="${esc(d.quotationNumber)}" oninput="ApexApp.ui.quotationDraft.quotationNumber = this.value">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Status</label>
                      <select class="form-control" onchange="ApexApp.ui.quotationDraft.status = this.value">
                        ${['Draft', 'Sent', 'Accepted', 'Rejected', 'Expired', 'Converted to Invoice'].map((st) => `
                          <option value="${st}" ${d.status === st ? 'selected' : ''}>${st}</option>
                        `).join('')}
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Quotation Date</label>
                      <input type="date" class="form-control" value="${esc(d.date)}" oninput="ApexApp.ui.quotationDraft.date = this.value">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Valid Until Date</label>
                      <input type="date" class="form-control" value="${esc(d.validUntil)}" oninput="ApexApp.ui.quotationDraft.validUntil = this.value">
                    </div>
                  </div>
                </div>
              </div>

              <!-- PRODUCT SELECTION & ITEMISED TABLE -->
              <div class="card mb-24">
                <div class="card-header">
                  <span class="card-title">2. Quotation Items (${d.items.length})</span>
                  <div class="flex-gap">
                    <button class="btn btn-primary btn-sm" onclick="ApexQuote.openAddQuotationItemModal('Glass Products')">+ Add Glass Product</button>
                    <button class="btn btn-accent btn-sm" onclick="ApexQuote.openAddQuotationItemModal('Aluminium Sections')">+ Add Aluminium Section</button>
                    <button class="btn btn-outline btn-sm" onclick="ApexQuote.openAddQuotationItemModal('Custom')">+ Custom Item</button>
                  </div>
                </div>
                <div class="card-body" style="padding:0">
                  ${d.items.length ? `
                    <div class="table-wrap" style="border:none;border-radius:0">
                      <table class="data-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Product &amp; Description</th>
                            <th>Dimensions</th>
                            <th>Qty</th>
                            <th>Measure</th>
                            <th>Unit Price</th>
                            <th>Total</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${d.items.map((it, idx) => `
                            <tr>
                              <td>${idx + 1}</td>
                              <td>
                                <strong>${esc(it.name)}</strong>
                                <div class="text-xs text-muted">${esc(it.description)}</div>
                                ${it.isOverridden ? '<span class="badge badge-warning mt-8">Manual Override</span>' : '<span class="badge badge-silver mt-8">Auto Rate</span>'}
                              </td>
                              <td class="tabular-nums">
                                ${it.category === 'Glass Products' && it.width ? `${it.width}×${it.height} ${unitShort(it.unit)}`
                                  : it.category === 'Aluminium Sections' && it.length ? `${it.length} ${unitShort(it.unit)}`
                                  : 'Custom'}
                              </td>
                              <td class="tabular-nums">${it.quantity}</td>
                              <td class="tabular-nums">${it.measureQty} ${esc(it.measureUnit)}</td>
                              <td class="tabular-nums">
                                ${formatINR(it.unitPrice)}
                                ${it.isOverridden && it.autoPrice ? `<div class="text-xs text-muted">Catalog: ${formatINR(it.autoPrice)}</div>` : ''}
                              </td>
                              <td class="tabular-nums fw-700">${formatINR(it.total)}</td>
                              <td>
                                <div class="flex-gap">
                                  <button class="btn btn-outline btn-sm" onclick="ApexQuote.openEditQuotationItemModal(${idx})">Edit</button>
                                  <button class="btn btn-danger btn-sm" onclick="ApexQuote.removeQuotationItem(${idx})">Remove</button>
                                </div>
                              </td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  ` : `
                    <div style="padding:36px;text-align:center">
                      <div class="fw-700 mb-8">No items added to this quotation yet</div>
                      <p class="text-sm text-muted mb-16">Add Glass Products, Aluminium Sections, or Custom items above, or transfer from the Calculators.</p>
                    </div>
                  `}
                </div>
              </div>

              <!-- ADDITIONAL CHARGES & TAXES -->
              <div class="card">
                <div class="card-header">
                  <span class="card-title">3. Labour, Logistics, Discounts &amp; GST</span>
                  <span class="text-xs text-muted">Role: <strong>${canOverride ? 'Owner (Full Price Control)' : 'Staff (Standard Pricing)'}</strong></span>
                </div>
                <div class="card-body">
                  <div class="form-grid">
                    <div class="form-group">
                      <label class="form-label">Labour Charges (₹)</label>
                      <input data-focus-id="qt-lab" type="number" min="0" class="form-control" value="${esc(d.labourCharges)}" oninput="ApexQuote.updateQuotationCharge('labourCharges', this.value)">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Installation Charges (₹)</label>
                      <input data-focus-id="qt-inst" type="number" min="0" class="form-control" value="${esc(d.installationCharges)}" oninput="ApexQuote.updateQuotationCharge('installationCharges', this.value)">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Transportation Charges (₹)</label>
                      <input data-focus-id="qt-trans" type="number" min="0" class="form-control" value="${esc(d.transportationCharges)}" oninput="ApexQuote.updateQuotationCharge('transportationCharges', this.value)">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Other Charges (₹)</label>
                      <input data-focus-id="qt-oth" type="number" min="0" class="form-control" value="${esc(d.otherCharges)}" oninput="ApexQuote.updateQuotationCharge('otherCharges', this.value)">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Discount (₹)</label>
                      <input data-focus-id="qt-disc" type="number" min="0" class="form-control" value="${esc(d.discount)}" oninput="ApexQuote.updateQuotationCharge('discount', this.value)">
                    </div>
                    <div class="form-group">
                      <label class="form-label">GST (%)</label>
                      <select class="form-control" onchange="ApexQuote.updateQuotationCharge('gstPercent', this.value)">
                        <option value="0" ${Number(d.gstPercent) === 0 ? 'selected' : ''}>0% (No GST / Non-GST)</option>
                        <option value="12" ${Number(d.gstPercent) === 12 ? 'selected' : ''}>12% GST</option>
                        <option value="18" ${Number(d.gstPercent) === 18 ? 'selected' : ''}>18% GST (Standard Glass &amp; Aluminium)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- FINAL QUOTATION SUMMARY & ACTIONS -->
            <div class="summary-box" id="qt-summary-box">
              ${buildQuotationSummaryInner(d, selectedCustomer, totals)}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildQuotationSummaryInner(d, selectedCustomer, totals) {
    return `
      <div class="text-xs fw-700" style="color:#93C5FD;letter-spacing:0.06em;text-transform:uppercase">Quotation Financial Summary</div>
      <div class="mt-8 mb-16" style="font-size:1.15rem;font-weight:700">${esc(d.quotationNumber)}</div>

      <div class="summary-line"><span>Customer</span><strong>${selectedCustomer ? esc(selectedCustomer.name) : 'Not Selected'}</strong></div>
      <div class="summary-line"><span>Items Count</span><strong>${d.items.length}</strong></div>
      <div class="summary-line"><span>Product Subtotal</span><strong class="tabular-nums">${formatINR(totals.productSubtotal)}</strong></div>
      <div class="summary-line"><span>Labour Charges</span><strong class="tabular-nums">+ ${formatINR(totals.labour)}</strong></div>
      <div class="summary-line"><span>Installation Charges</span><strong class="tabular-nums">+ ${formatINR(totals.installation)}</strong></div>
      <div class="summary-line"><span>Transportation</span><strong class="tabular-nums">+ ${formatINR(totals.transport)}</strong></div>
      <div class="summary-line"><span>Other Charges</span><strong class="tabular-nums">+ ${formatINR(totals.other)}</strong></div>
      <div class="summary-line"><span>Discount</span><strong class="tabular-nums">- ${formatINR(totals.discount)}</strong></div>
      <div class="summary-line"><span>GST (${totals.gstPercent}%)</span><strong class="tabular-nums">+ ${formatINR(totals.gstAmount)}</strong></div>
      <div class="summary-line total"><span>Grand Total</span><span class="tabular-nums">${formatINR(totals.grandTotal)}</span></div>

      <div class="mt-16" style="display:flex;flex-direction:column;gap:8px">
        <button class="btn btn-accent" onclick="ApexQuote.saveCurrentQuotation()">Save Quotation to Customer History</button>
        <button class="btn btn-outline-light" onclick="ApexQuote.previewCurrentQuotation()">Preview &amp; Print Quotation (A4)</button>
        <button class="btn btn-whatsapp" onclick="ApexQuote.shareDraftQuotationWhatsApp()">Share on WhatsApp</button>
        <button class="btn btn-outline-light" onclick="ApexQuote.copyQuotationLink('${esc(d.quotationNumber)}')">Copy Shareable Link</button>
        <button class="btn btn-primary" style="border:1px solid #60A5FA" onclick="ApexQuote.convertDraftToInvoice()">Convert to Invoice &rarr;</button>
      </div>
      <p class="text-xs mt-12" style="color:#94A3B8">Illustrative quotation demonstration. Saving links directly to the selected customer’s CRM profile.</p>
    `;
  }

  function selectQuotationCustomer(custId) {
    ApexApp.ui.quotationDraft.customerId = custId;
    ApexApp.render();
  }

  function updateQuotationCharge(key, val) {
    const n = Math.max(0, Number(val || 0));
    const d = ApexApp.ui.quotationDraft;
    d[key] = n;
    const sumBox = document.getElementById('qt-summary-box');
    if (sumBox) {
      const selectedCustomer = ApexApp.state.customers.find((c) => c.id === d.customerId) || null;
      const totals = computeDocumentTotals(d);
      sumBox.innerHTML = buildQuotationSummaryInner(d, selectedCustomer, totals);
    } else {
      ApexApp.render();
    }
  }

  function removeQuotationItem(idx) {
    ApexApp.ui.quotationDraft.items.splice(idx, 1);
    showToast('Item removed from quotation.', 'info');
    ApexApp.render();
  }

  function resetQuotationDraft() {
    const s = ApexApp.state.settings;
    const nextNum = ApexApp.state.quotations.length + 1;
    const dt = new Date();
    const valid = new Date();
    valid.setDate(dt.getDate() + 15);
    ApexApp.ui.quotationDraft = {
      editingId: null,
      quotationNumber: `QT-2026-${String(nextNum).padStart(3, '0')}`,
      customerId: '',
      date: dt.toISOString().slice(0, 10),
      validUntil: valid.toISOString().slice(0, 10),
      status: 'Draft',
      items: [],
      labourCharges: s.defaultLabourCharge,
      installationCharges: s.defaultInstallationCharge,
      transportationCharges: s.defaultTransportCharge,
      otherCharges: 0,
      discount: 0,
      gstPercent: s.defaultGstPercent
    };
    showToast('Started a fresh quotation draft.', 'info');
    ApexApp.render();
  }

  // Modal: Register New Customer inline with duplicate mobile validation
  function openQuickCustomerModal() {
    const nextNum = ApexApp.state.customers.length + 1;
    const autoId = `CUST-${String(nextNum).padStart(4, '0')}`;
    openModal({
      title: 'Register New Customer (CRM)',
      bodyHtml: `
        <form id="quick-cust-form">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">Auto-Generated Customer ID</label>
              <input class="form-control" readonly value="${autoId}" id="qc-id">
            </div>
            <div class="form-group">
              <label class="form-label">Customer Type <span class="req">*</span></label>
              <select class="form-control" id="qc-type">
                <option>Residential Customer</option>
                <option>Commercial Customer</option>
                <option>Contractor</option>
                <option>Dealer</option>
                <option>Builder</option>
                <option>Other</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Customer Name <span class="req">*</span></label>
              <input class="form-control" id="qc-name" required placeholder="Full Name or Company">
            </div>
            <div class="form-group">
              <label class="form-label">Mobile Number <span class="req">*</span></label>
              <input class="form-control" id="qc-mobile" required placeholder="10-digit mobile">
              <div id="qc-dup-warn" class="field-error" style="display:none"></div>
            </div>
            <div class="form-group">
              <label class="form-label">WhatsApp Number</label>
              <input class="form-control" id="qc-wa" placeholder="Same as mobile if blank">
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-control" id="qc-email" placeholder="Optional">
            </div>
            <div class="form-group full">
              <label class="form-label">Full Address <span class="req">*</span></label>
              <input class="form-control" id="qc-address" required placeholder="Street / Building / Society">
            </div>
            <div class="form-group">
              <label class="form-label">City <span class="req">*</span></label>
              <input class="form-control" id="qc-city" required value="Ahmedabad">
            </div>
            <div class="form-group">
              <label class="form-label">PIN Code</label>
              <input class="form-control" id="qc-pin" placeholder="380015">
            </div>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ApexUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="ApexQuote.saveQuickCustomer()">Save &amp; Select Customer</button>
      `
    });
  }

  function saveQuickCustomer() {
    const id = document.getElementById('qc-id').value;
    const name = document.getElementById('qc-name').value.trim();
    const mobile = document.getElementById('qc-mobile').value.trim();
    const wa = document.getElementById('qc-wa').value.trim() || mobile;
    const email = document.getElementById('qc-email').value.trim();
    const address = document.getElementById('qc-address').value.trim();
    const city = document.getElementById('qc-city').value.trim();
    const pin = document.getElementById('qc-pin').value.trim();
    const type = document.getElementById('qc-type').value;

    if (!name || !mobile || !address || !city) {
      showToast('Please fill all required customer fields.', 'error');
      return;
    }

    const dup = ApexApp.state.customers.find((c) => c.mobile.replace(/\D/g, '') === mobile.replace(/\D/g, ''));
    if (dup) {
      const warn = document.getElementById('qc-dup-warn');
      warn.style.display = 'block';
      warn.textContent = `Duplicate prevented: Mobile belongs to ${dup.name} (${dup.id}). Select them from the dropdown instead.`;
      return;
    }

    ApexApp.state.customers.unshift({
      id,
      name,
      mobile,
      whatsapp: wa,
      email,
      address,
      city,
      state: 'Gujarat',
      pincode: pin,
      type,
      registrationDate: new Date().toISOString().slice(0, 10),
      status: 'Active',
      notes: []
    });
    saveState(ApexApp.state);
    ApexApp.ui.quotationDraft.customerId = id;
    closeModal();
    showToast(`Customer ${name} (${id}) registered and selected!`, 'success');
    ApexApp.render();
  }

  // Modal: Add or Edit Quotation Item
  function openAddQuotationItemModal(mode, editIdx = null) {
    const state = ApexApp.state;
    const canOverride = state.settings.currentRole === 'owner';
    const existing = editIdx != null ? ApexApp.ui.quotationDraft.items[editIdx] : null;
    const cat = existing ? existing.category : mode;
    const prods = state.products.filter((p) => p.status === 'Active' && (cat === 'Custom' ? false : p.mainCategory === cat));
    const selProd = existing && existing.productId
      ? state.products.find((p) => p.id === existing.productId) || prods[0]
      : prods[0];

    const thicknesses = selProd ? (selProd.thicknesses || []) : [];
    const selThick = existing ? existing.thickness : (selProd ? selProd.defaultThickness : '');
    const autoPrice = selProd ? getProductThicknessPrice(selProd, selThick) : 0;

    openModal({
      title: existing ? `Edit Quotation Item #${editIdx + 1}` : `Add ${cat === 'Custom' ? 'Custom Product' : cat}`,
      bodyHtml: `
        <div class="form-grid">
          ${cat !== 'Custom' ? `
            <div class="form-group">
              <label class="form-label">Select Product</label>
              <select class="form-control" id="qi-prod" onchange="ApexQuote.refreshModalProduct('${cat}')">
                ${prods.map((p) => `<option value="${esc(p.id)}" ${selProd && p.id === selProd.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">${cat === 'Glass Products' ? 'Thickness' : 'Section Type'}</label>
              <select class="form-control" id="qi-thick" onchange="ApexQuote.refreshModalRate()">
                ${thicknesses.map((t) => `<option value="${esc(t.label)}" ${t.label === selThick ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
              </select>
            </div>
          ` : `
            <div class="form-group full">
              <label class="form-label">Custom Product Name <span class="req">*</span></label>
              <input class="form-control" id="qi-custom-name" value="${esc(existing ? existing.name : '')}" placeholder="E.g. SS 304 Floor Spring & Patch Fitting Set">
            </div>
          `}

          <div class="form-group full">
            <label class="form-label">Item Description</label>
            <input class="form-control" id="qi-desc" value="${esc(existing ? existing.description : (selProd ? selProd.description.slice(0, 70) : ''))}">
          </div>

          ${cat === 'Glass Products' ? `
            <div class="form-group">
              <label class="form-label">Width</label>
              <input type="number" step="any" min="0.01" class="form-control" id="qi-w" value="${existing ? existing.width : 6}">
            </div>
            <div class="form-group">
              <label class="form-label">Height</label>
              <input type="number" step="any" min="0.01" class="form-control" id="qi-h" value="${existing ? existing.height : 4}">
            </div>
            <div class="form-group">
              <label class="form-label">Unit</label>
              <select class="form-control" id="qi-unit">
                <option value="Feet" ${!existing || existing.unit === 'Feet' ? 'selected' : ''}>Feet</option>
                <option value="Inches" ${existing && existing.unit === 'Inches' ? 'selected' : ''}>Inches</option>
                <option value="Millimetres" ${existing && existing.unit === 'Millimetres' ? 'selected' : ''}>Millimetres</option>
              </select>
            </div>
          ` : cat === 'Aluminium Sections' ? `
            <div class="form-group">
              <label class="form-label">Length</label>
              <input type="number" step="any" min="0.01" class="form-control" id="qi-l" value="${existing ? existing.length : 12}">
            </div>
            <div class="form-group">
              <label class="form-label">Unit</label>
              <select class="form-control" id="qi-unit">
                <option value="Feet" ${!existing || existing.unit === 'Feet' ? 'selected' : ''}>Feet</option>
                <option value="Inches" ${existing && existing.unit === 'Inches' ? 'selected' : ''}>Inches</option>
                <option value="Millimetres" ${existing && existing.unit === 'Millimetres' ? 'selected' : ''}>Millimetres</option>
              </select>
            </div>
          ` : `
            <div class="form-group">
              <label class="form-label">Unit Label</label>
              <input class="form-control" id="qi-custom-unit" value="${esc(existing ? existing.measureUnit : 'Set / Nos')}">
            </div>
          `}

          <div class="form-group">
            <label class="form-label">Quantity</label>
            <input type="number" step="1" min="1" class="form-control" id="qi-qty" value="${existing ? existing.quantity : 2}">
          </div>

          <div class="form-group">
            <label class="form-label">Unit Rate (₹) ${cat !== 'Custom' && !canOverride ? '(Locked for Staff Role)' : ''}</label>
            <input type="number" step="any" min="0" class="form-control" id="qi-rate"
              value="${existing ? existing.unitPrice : (cat === 'Custom' ? 1500 : autoPrice)}"
              ${cat !== 'Custom' && !canOverride ? 'readonly' : ''}>
            ${cat !== 'Custom' ? `<span class="field-hint" id="qi-auto-hint">Catalog Auto-Price: ${formatINR(autoPrice)}</span>` : ''}
          </div>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ApexUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="ApexQuote.saveQuotationItemFromModal('${esc(cat)}', ${editIdx == null ? 'null' : editIdx})">
          ${existing ? 'Update Item' : 'Add to Quotation'}
        </button>
      `
    });
  }

  function openEditQuotationItemModal(idx) {
    const it = ApexApp.ui.quotationDraft.items[idx];
    if (!it) return;
    openAddQuotationItemModal(it.category || 'Custom', idx);
  }

  function refreshModalProduct() {
    const prodId = document.getElementById('qi-prod').value;
    const prod = ApexApp.state.products.find((p) => p.id === prodId);
    if (!prod) return;
    const thickEl = document.getElementById('qi-thick');
    thickEl.innerHTML = (prod.thicknesses || []).map((t) => `<option value="${esc(t.label)}">${esc(t.label)}</option>`).join('');
    document.getElementById('qi-desc').value = prod.description.slice(0, 70);
    refreshModalRate();
  }

  function refreshModalRate() {
    const prodId = document.getElementById('qi-prod').value;
    const thick = document.getElementById('qi-thick').value;
    const prod = ApexApp.state.products.find((p) => p.id === prodId);
    if (!prod) return;
    const rate = getProductThicknessPrice(prod, thick);
    document.getElementById('qi-rate').value = rate;
    const hint = document.getElementById('qi-auto-hint');
    if (hint) hint.textContent = `Catalog Auto-Price: ${formatINR(rate)}`;
  }

  function saveQuotationItemFromModal(cat, editIdx) {
    const qty = Number(document.getElementById('qi-qty').value);
    const rate = Number(document.getElementById('qi-rate').value);
    const desc = document.getElementById('qi-desc').value.trim();

    if (!Number.isInteger(qty) || qty <= 0 || !Number.isFinite(rate) || rate < 0) {
      showToast('Enter valid positive quantity and rate.', 'error');
      return;
    }

    let item;
    if (cat === 'Glass Products') {
      const prod = ApexApp.state.products.find((p) => p.id === document.getElementById('qi-prod').value);
      const thick = document.getElementById('qi-thick').value;
      const w = Number(document.getElementById('qi-w').value);
      const h = Number(document.getElementById('qi-h').value);
      const unit = document.getElementById('qi-unit').value;
      if (!w || w <= 0 || !h || h <= 0) {
        showToast('Enter valid width and height.', 'error');
        return;
      }
      const autoPrice = getProductThicknessPrice(prod, thick);
      const calc = calculateGlassItem({ width: w, height: h, unit, quantity: qty, ratePerSqFt: rate });
      item = {
        id: 'QI-' + Date.now(),
        productId: prod.id,
        category: 'Glass Products',
        name: prod.name,
        description: desc || `${thick} Glass`,
        thickness: thick,
        width: w,
        height: h,
        length: 0,
        unit,
        quantity: qty,
        measureQty: calc.totalArea,
        measureUnit: 'sq. ft.',
        autoPrice,
        unitPrice: rate,
        isOverridden: rate !== autoPrice,
        total: calc.basePrice
      };
    } else if (cat === 'Aluminium Sections') {
      const prod = ApexApp.state.products.find((p) => p.id === document.getElementById('qi-prod').value);
      const thick = document.getElementById('qi-thick').value;
      const len = Number(document.getElementById('qi-l').value);
      const unit = document.getElementById('qi-unit').value;
      if (!len || len <= 0) {
        showToast('Enter valid length.', 'error');
        return;
      }
      const autoPrice = getProductThicknessPrice(prod, thick);
      const calc = calculateAluminiumItem({ length: len, unit, quantity: qty, ratePerRunFt: rate });
      item = {
        id: 'QI-' + Date.now(),
        productId: prod.id,
        category: 'Aluminium Sections',
        name: prod.name,
        description: desc || thick,
        thickness: thick,
        width: 0,
        height: 0,
        length: len,
        unit,
        quantity: qty,
        measureQty: calc.totalLength,
        measureUnit: 'running ft.',
        autoPrice,
        unitPrice: rate,
        isOverridden: rate !== autoPrice,
        total: calc.basePrice
      };
    } else {
      const name = document.getElementById('qi-custom-name').value.trim();
      const cUnit = document.getElementById('qi-custom-unit').value.trim() || 'Nos';
      if (!name) {
        showToast('Enter custom item name.', 'error');
        return;
      }
      item = {
        id: 'QI-' + Date.now(),
        productId: null,
        category: 'Custom',
        name,
        description: desc || 'Custom hardware / fabrication item',
        thickness: '',
        width: 0,
        height: 0,
        length: 0,
        unit: cUnit,
        quantity: qty,
        measureQty: qty,
        measureUnit: cUnit,
        autoPrice: null,
        unitPrice: rate,
        isOverridden: false,
        total: Math.round(qty * rate)
      };
    }

    if (editIdx != null) {
      ApexApp.ui.quotationDraft.items[editIdx] = item;
      showToast('Quotation item updated.', 'success');
    } else {
      ApexApp.ui.quotationDraft.items.push(item);
      showToast(`${item.name} added to quotation.`, 'success');
    }
    closeModal();
    ApexApp.render();
  }

  function saveCurrentQuotation(silent = false) {
    const d = ensureQuotationDraft();
    if (!d.customerId) {
      showToast('Please select or register a customer before saving.', 'error');
      return null;
    }
    if (!d.items.length) {
      showToast('Add at least one item before saving the quotation.', 'error');
      return null;
    }

    const record = {
      id: d.editingId || d.quotationNumber,
      quotationNumber: d.quotationNumber,
      customerId: d.customerId,
      date: d.date,
      validUntil: d.validUntil,
      status: d.status || 'Sent',
      invoiceId: d.invoiceId || null,
      items: JSON.parse(JSON.stringify(d.items)),
      labourCharges: Number(d.labourCharges || 0),
      installationCharges: Number(d.installationCharges || 0),
      transportationCharges: Number(d.transportationCharges || 0),
      otherCharges: Number(d.otherCharges || 0),
      discount: Number(d.discount || 0),
      gstPercent: Number(d.gstPercent || 0)
    };

    const existingIdx = ApexApp.state.quotations.findIndex((q) => q.id === record.id);
    if (existingIdx >= 0) {
      ApexApp.state.quotations[existingIdx] = record;
    } else {
      ApexApp.state.quotations.unshift(record);
    }
    d.editingId = record.id;
    saveState(ApexApp.state);
    if (!silent) {
      showToast(`Quotation ${record.quotationNumber} saved to customer history!`, 'success');
    }
    ApexApp.render();
    return record;
  }

  function previewCurrentQuotation() {
    const d = ensureQuotationDraft();
    const cust = ApexApp.state.customers.find((c) => c.id === d.customerId);
    const html = buildA4DocumentHTML({
      docType: 'QUOTATION',
      docNumber: d.quotationNumber,
      date: d.date,
      secondaryLabel: 'Valid Until',
      secondaryValue: d.validUntil,
      statusBadgeText: d.status || 'Draft',
      customer: cust,
      doc: d
    });

    openModal({
      title: `Quotation Preview — ${d.quotationNumber}`,
      wide: true,
      bodyHtml: html,
      footerHtml: `
        <button class="btn btn-outline" onclick="ApexUI.closeModal()">Close</button>
        <button class="btn btn-outline" onclick="window.print()">Print Quotation</button>
        <button class="btn btn-primary" onclick="ApexUI.openPdfDownloadDemo({ docType: 'Quotation', docNumber: '${esc(d.quotationNumber)}' })">Download PDF</button>
      `
    });
  }

  function shareDraftQuotationWhatsApp() {
    const d = ensureQuotationDraft();
    const cust = ApexApp.state.customers.find((c) => c.id === d.customerId);
    const totals = computeDocumentTotals(d);
    openWhatsAppShareDemo({
      customerName: cust ? cust.name : 'Valued Customer',
      customerPhone: cust ? (cust.whatsapp || cust.mobile) : '',
      docType: 'Quotation',
      docNumber: d.quotationNumber,
      totalAmount: totals.grandTotal,
      summaryText: `${d.items.length} item(s) incl. GST (${totals.gstPercent}%)`
    });
  }

  function copyQuotationLink(docNum) {
    const url = `https://docs.siddeshwariglassalu.demo/view/${encodeURIComponent(docNum)}`;
    copyText(url, `Shareable link copied: ${url}`);
  }

  function convertDraftToInvoice() {
    const saved = saveCurrentQuotation(true);
    if (!saved) return;
    convertQuotationIdToInvoice(saved.id);
  }

  function convertQuotationIdToInvoice(quotationId) {
    const state = ApexApp.state;
    const q = state.quotations.find((item) => item.id === quotationId);
    if (!q) return;

    if (q.invoiceId) {
      const existingInv = state.invoices.find((i) => i.id === q.invoiceId);
      if (existingInv) {
        showToast(`Opening existing invoice ${existingInv.invoiceNumber}.`, 'info');
        ApexApp.navigate('invoice-preview', { id: existingInv.id });
        return;
      }
    }

    const invNum = `INV-2026-${String(state.invoices.length + 1).padStart(3, '0')}`;
    const newInv = {
      id: invNum,
      invoiceNumber: invNum,
      quotationId: q.id,
      customerId: q.customerId,
      date: new Date().toISOString().slice(0, 10),
      items: JSON.parse(JSON.stringify(q.items)),
      labourCharges: q.labourCharges,
      installationCharges: q.installationCharges,
      transportationCharges: q.transportationCharges,
      otherCharges: q.otherCharges,
      discount: q.discount,
      gstPercent: q.gstPercent
    };

    state.invoices.unshift(newInv);
    q.status = 'Converted to Invoice';
    q.invoiceId = newInv.id;
    saveState(state);
    showToast(`Converted ${q.quotationNumber} into Invoice ${newInv.invoiceNumber}!`, 'success');
    ApexApp.navigate('invoice-preview', { id: newInv.id });
  }

  // =========================================================================
  // PAGE 7 & 8: A4 INVOICE PREVIEW, DOWNLOAD PDF & WHATSAPP SHARING
  // =========================================================================
  function buildA4DocumentHTML({ docType, docNumber, date, secondaryLabel, secondaryValue, statusBadgeText, customer, doc }) {
    const s = ApexApp.state.settings;
    const totals = computeDocumentTotals(doc);
    return `
      <div class="a4-sheet">
        <div class="a4-header">
          <div>
            <div class="flex-gap mb-8">
              ${logoSVG(false)}
              <div>
                <div style="font-size:1.3rem;font-weight:800;color:var(--navy-900)">${esc(s.companyName)}</div>
                <div class="text-xs text-muted">${esc(s.tagline)}</div>
              </div>
            </div>
            <div class="text-xs text-secondary mt-8" style="max-width:380px">${esc(s.address)}</div>
            <div class="text-xs text-secondary mt-8">Phone: <strong>${esc(s.phone)}</strong> | Email: <strong>${esc(s.email)}</strong></div>
            <div class="text-xs text-secondary">GSTIN: <strong>${esc(s.gstin)}</strong></div>
          </div>

          <div style="text-align:right">
            <div style="font-size:1.5rem;font-weight:800;color:var(--navy-800);letter-spacing:0.04em">${esc(docType)}</div>
            <div class="text-sm fw-700 mt-8"># ${esc(docNumber)}</div>
            <div class="text-xs text-muted mt-8">Date: <strong>${esc(date)}</strong></div>
            <div class="text-xs text-muted">${esc(secondaryLabel)}: <strong>${esc(secondaryValue)}</strong></div>
            <div class="mt-8">${statusBadge(statusBadgeText)}</div>
          </div>
        </div>

        <div class="a4-meta-grid">
          <div>
            <div class="text-xs fw-700 text-muted mb-8">BILL TO / CUSTOMER DETAILS</div>
            ${customer ? `
              <div class="fw-700">${esc(customer.name)}</div>
              <div class="text-xs text-muted">Customer ID: ${esc(customer.id)} (${esc(customer.type)})</div>
              <div class="text-sm mt-8">Mobile: <strong>${esc(customer.mobile)}</strong></div>
              <div class="text-sm">${esc(customer.address)}, ${esc(customer.city)} ${esc(customer.pincode || '')}</div>
            ` : '<div class="text-sm text-muted">Walk-in / Customer not selected</div>'}
          </div>
          <div>
            <div class="text-xs fw-700 text-muted mb-8">PAYMENT &amp; BANK DETAILS</div>
            <div class="text-sm"><strong>UPI ID:</strong> ${esc(s.upiId)}</div>
            <div class="text-xs text-secondary mt-8">${esc(s.bankDetails)}</div>
            <div class="illustrative-note mt-12">Illustrative Demo Document – Sample Rates</div>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product Description</th>
                <th>Dimensions</th>
                <th>Qty</th>
                <th>Unit</th>
                <th>Unit Price</th>
                <th style="text-align:right">Total Amount</th>
              </tr>
            </thead>
            <tbody>
              ${(doc.items || []).map((it, i) => `
                <tr>
                  <td>${i + 1}</td>
                  <td><strong>${esc(it.name)}</strong><div class="text-xs text-muted">${esc(it.description)}</div></td>
                  <td class="tabular-nums">${it.width ? `${it.width}×${it.height} ${unitShort(it.unit)}` : it.length ? `${it.length} ${unitShort(it.unit)}` : 'Custom'}</td>
                  <td class="tabular-nums">${it.quantity}</td>
                  <td class="tabular-nums">${it.measureQty} ${esc(it.measureUnit)}</td>
                  <td class="tabular-nums">${formatINR(it.unitPrice)}</td>
                  <td class="tabular-nums fw-700" style="text-align:right">${formatINR(it.total)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="grid-2 mt-24" style="align-items:start">
          <div>
            <div class="text-xs fw-700 text-muted">AMOUNT IN WORDS</div>
            <div class="text-sm fw-700 mt-8" style="color:var(--navy-800)">${esc(numberToWordsINR(totals.grandTotal))}</div>
            <div class="text-xs fw-700 text-muted mt-16">TERMS &amp; CONDITIONS</div>
            <pre class="text-xs text-secondary mt-8" style="white-space:pre-wrap;font-family:inherit">${esc(s.terms)}</pre>
          </div>

          <div style="background:#F8FAFC;border:1px solid var(--silver-200);border-radius:6px;padding:16px">
            <div class="flex-between text-sm mb-8"><span>Product Subtotal</span><strong class="tabular-nums">${formatINR(totals.productSubtotal)}</strong></div>
            <div class="flex-between text-sm mb-8"><span>Labour Charges</span><span class="tabular-nums">${formatINR(totals.labour)}</span></div>
            <div class="flex-between text-sm mb-8"><span>Installation Charges</span><span class="tabular-nums">${formatINR(totals.installation)}</span></div>
            <div class="flex-between text-sm mb-8"><span>Transportation</span><span class="tabular-nums">${formatINR(totals.transport)}</span></div>
            ${totals.other ? `<div class="flex-between text-sm mb-8"><span>Other Charges</span><span class="tabular-nums">${formatINR(totals.other)}</span></div>` : ''}
            <div class="flex-between text-sm mb-8"><span>Discount</span><span class="tabular-nums">- ${formatINR(totals.discount)}</span></div>
            <div class="flex-between text-sm mb-8"><span>GST (${totals.gstPercent}%)</span><span class="tabular-nums">${formatINR(totals.gstAmount)}</span></div>
            <div class="flex-between mt-12" style="border-top:2px solid var(--navy-800);padding-top:10px;font-size:1.15rem;font-weight:800;color:var(--navy-900)">
              <span>Grand Total</span>
              <span class="tabular-nums">${formatINR(totals.grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderInvoicePreview(invoiceId) {
    const state = ApexApp.state;
    const inv = state.invoices.find((i) => i.id === invoiceId) || state.invoices[0];
    if (!inv) {
      return `<div class="container section"><div class="card"><div class="card-body">No invoice found.</div></div></div>`;
    }
    const cust = state.customers.find((c) => c.id === inv.customerId);
    const paySum = getInvoicePaymentSummary(state, inv);
    const canEdit = state.settings.currentRole === 'owner';

    const a4Html = buildA4DocumentHTML({
      docType: 'TAX INVOICE',
      docNumber: inv.invoiceNumber,
      date: inv.date,
      secondaryLabel: 'Quotation Ref',
      secondaryValue: inv.quotationId || 'Direct Invoice',
      statusBadgeText: paySum.status,
      customer: cust,
      doc: inv
    });

    return `
      <section class="section-sm">
        <div class="container">
          <div class="flex-between mb-16 no-print">
            <div class="flex-gap">
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-invoices')">&larr; Invoice Management</button>
              <span class="badge badge-navy">Paid: ${formatINR(paySum.paidAmount)} | Balance: ${formatINR(paySum.balance)}</span>
            </div>
            <div class="flex-gap">
              <button class="btn btn-outline btn-sm" onclick="ApexUI.openPdfDownloadDemo({ docType: 'Invoice', docNumber: '${esc(inv.invoiceNumber)}' })">Download PDF</button>
              <button class="btn btn-outline btn-sm" onclick="window.print()">Print Invoice</button>
              <button class="btn btn-whatsapp btn-sm" onclick="ApexQuote.shareInvoiceWhatsApp('${esc(inv.id)}')">Share on WhatsApp</button>
              <button class="btn btn-outline btn-sm" onclick="ApexQuote.copyQuotationLink('${esc(inv.invoiceNumber)}')">Copy Link</button>
              <button class="btn btn-primary btn-sm" onclick="ApexQuote.openEditInvoiceModal('${esc(inv.id)}')" ${!canEdit ? 'title="Restricted in Staff role"' : ''}>Edit Invoice</button>
              ${paySum.balance > 0 ? `<button class="btn btn-accent btn-sm" onclick="ApexAdmin.openRecordPaymentModal('${esc(inv.customerId)}', '${esc(inv.id)}')">Record Payment</button>` : ''}
            </div>
          </div>
          ${a4Html}
        </div>
      </section>
    `;
  }

  function shareInvoiceWhatsApp(invoiceId) {
    const state = ApexApp.state;
    const inv = state.invoices.find((i) => i.id === invoiceId);
    if (!inv) return;
    const cust = state.customers.find((c) => c.id === inv.customerId);
    const paySum = getInvoicePaymentSummary(state, inv);
    openWhatsAppShareDemo({
      customerName: cust ? cust.name : 'Valued Customer',
      customerPhone: cust ? (cust.whatsapp || cust.mobile) : '',
      docType: 'Invoice',
      docNumber: inv.invoiceNumber,
      totalAmount: paySum.grandTotal,
      summaryText: `${inv.items.length} item(s) | Status: ${paySum.status} | Balance: ${formatINR(paySum.balance)}`
    });
  }

  function openEditInvoiceModal(invoiceId) {
    const state = ApexApp.state;
    if (state.settings.currentRole !== 'owner') {
      showToast('Permission Denied: Switch to Owner role in Admin Settings to edit invoices.', 'error');
      return;
    }
    const inv = state.invoices.find((i) => i.id === invoiceId);
    if (!inv) return;
    openModal({
      title: `Edit Invoice Charges — ${inv.invoiceNumber}`,
      bodyHtml: `
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Invoice Date</label>
            <input type="date" class="form-control" id="ei-date" value="${esc(inv.date)}">
          </div>
          <div class="form-group">
            <label class="form-label">GST (%)</label>
            <input type="number" min="0" class="form-control" id="ei-gst" value="${esc(inv.gstPercent)}">
          </div>
          <div class="form-group">
            <label class="form-label">Labour Charges (₹)</label>
            <input type="number" min="0" class="form-control" id="ei-labour" value="${esc(inv.labourCharges)}">
          </div>
          <div class="form-group">
            <label class="form-label">Installation Charges (₹)</label>
            <input type="number" min="0" class="form-control" id="ei-install" value="${esc(inv.installationCharges)}">
          </div>
          <div class="form-group">
            <label class="form-label">Transportation Charges (₹)</label>
            <input type="number" min="0" class="form-control" id="ei-trans" value="${esc(inv.transportationCharges)}">
          </div>
          <div class="form-group">
            <label class="form-label">Discount (₹)</label>
            <input type="number" min="0" class="form-control" id="ei-disc" value="${esc(inv.discount)}">
          </div>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ApexUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="ApexQuote.saveEditedInvoice('${esc(inv.id)}')">Save Invoice Changes</button>
      `
    });
  }

  function saveEditedInvoice(invoiceId) {
    const inv = ApexApp.state.invoices.find((i) => i.id === invoiceId);
    if (!inv) return;
    inv.date = document.getElementById('ei-date').value;
    inv.gstPercent = Number(document.getElementById('ei-gst').value || 0);
    inv.labourCharges = Number(document.getElementById('ei-labour').value || 0);
    inv.installationCharges = Number(document.getElementById('ei-install').value || 0);
    inv.transportationCharges = Number(document.getElementById('ei-trans').value || 0);
    inv.discount = Number(document.getElementById('ei-disc').value || 0);
    saveState(ApexApp.state);
    closeModal();
    showToast(`Invoice ${inv.invoiceNumber} updated.`, 'success');
    ApexApp.render();
  }

  function loadQuotationIntoDraft(quotationId) {
    const q = ApexApp.state.quotations.find((item) => item.id === quotationId);
    if (!q) return;
    ApexApp.ui.quotationDraft = {
      editingId: q.id,
      quotationNumber: q.quotationNumber,
      customerId: q.customerId,
      date: q.date,
      validUntil: q.validUntil,
      status: q.status,
      invoiceId: q.invoiceId || null,
      items: JSON.parse(JSON.stringify(q.items)),
      labourCharges: q.labourCharges,
      installationCharges: q.installationCharges,
      transportationCharges: q.transportationCharges,
      otherCharges: q.otherCharges,
      discount: q.discount,
      gstPercent: q.gstPercent
    };
    ApexApp.navigate('admin-quotation-edit');
  }

  global.ApexQuote = {
    renderCombinedQuotationGenerator,
    selectQuotationCustomer,
    updateQuotationCharge,
    removeQuotationItem,
    resetQuotationDraft,
    openQuickCustomerModal,
    saveQuickCustomer,
    openAddQuotationItemModal,
    openEditQuotationItemModal,
    refreshModalProduct,
    refreshModalRate,
    saveQuotationItemFromModal,
    saveCurrentQuotation,
    previewCurrentQuotation,
    shareDraftQuotationWhatsApp,
    copyQuotationLink,
    convertDraftToInvoice,
    convertQuotationIdToInvoice,
    renderInvoicePreview,
    shareInvoiceWhatsApp,
    openEditInvoiceModal,
    saveEditedInvoice,
    loadQuotationIntoDraft
  };
})(window);
