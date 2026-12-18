/* ==========================================================================
   SIDDESHWARI GLASS & ALUMINIUM - SHARED HELPERS, MATH CONVERSIONS, MODALS & ROUTER
   ========================================================================== */

(function (global) {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Convert Feet, Inches, or Millimetres to Feet
  function toFeet(value, unit) {
    const v = Number(value);
    if (!Number.isFinite(v) || v <= 0) return 0;
    switch (unit) {
      case 'Feet': return v;
      case 'Inches': return v / 12;
      case 'Millimetres': return v / 304.8;
      default: return v;
    }
  }

  function unitShort(unit) {
    if (unit === 'Feet') return 'ft';
    if (unit === 'Inches') return 'in';
    if (unit === 'Millimetres') return 'mm';
    return unit;
  }

  function round2(val) {
    return Math.round((Number(val) + Number.EPSILON) * 100) / 100;
  }

  // Glass area calculation: converts width & height to feet, computes sq. ft.
  function calculateGlassItem({ width, height, unit, quantity, ratePerSqFt }) {
    const wFt = toFeet(width, unit);
    const hFt = toFeet(height, unit);
    const areaPerPiece = round2(wFt * hFt);
    const totalArea = round2(areaPerPiece * Number(quantity || 0));
    const basePrice = Math.round(totalArea * Number(ratePerSqFt || 0));
    return { areaPerPiece, totalArea, basePrice };
  }

  // Aluminium running length calculation: converts length to feet, computes running ft.
  function calculateAluminiumItem({ length, unit, quantity, ratePerRunFt }) {
    const lFt = toFeet(length, unit);
    const lengthPerPiece = round2(lFt);
    const totalLength = round2(lengthPerPiece * Number(quantity || 0));
    const basePrice = Math.round(totalLength * Number(ratePerRunFt || 0));
    return { lengthPerPiece, totalLength, basePrice };
  }

  function getEffectivePrice(thicknessObj) {
    if (!thicknessObj) return 0;
    return thicknessObj.overridePrice != null && thicknessObj.overridePrice !== ''
      ? Number(thicknessObj.overridePrice)
      : Number(thicknessObj.price || 0);
  }

  function getProductThicknessPrice(product, thicknessLabel) {
    if (!product) return 0;
    const found = (product.thicknesses || []).find((t) => t.label === thicknessLabel);
    if (found) return getEffectivePrice(found);
    if (product.thicknesses && product.thicknesses.length) {
      return getEffectivePrice(product.thicknesses[0]);
    }
    return Number(product.price || 0);
  }

  // Crisp Architectural SVG Brand Logo
  function logoSVG(light) {
    const stroke = light ? '#FFFFFF' : '#0F2744';
    const accent = light ? '#60A5FA' : '#1D5B9B';
    return `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="20" height="28" rx="2" stroke="${stroke}" stroke-width="2.4"/>
        <path d="M13 4V32" stroke="${accent}" stroke-width="2"/>
        <path d="M23 11H32V32H17" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M7 11L11 7M7 16L12 11" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    `;
  }

  // Toast Notification
  function showToast(message, type = 'info') {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${esc(message)}</span><button style="background:none;border:none;color:#94A3B8;cursor:pointer;font-size:16px" aria-label="Close">&times;</button>`;
    el.querySelector('button').onclick = () => el.remove();
    stack.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 4200);
  }

  // Modal Helper
  function openModal({ title, bodyHtml, footerHtml = '', wide = false }) {
    const backdrop = document.getElementById('app-modal');
    const dialog = backdrop.querySelector('.modal-dialog');
    dialog.classList.toggle('wide', Boolean(wide));
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-footer').innerHTML = footerHtml;
    backdrop.classList.add('open');
  }

  function closeModal() {
    const backdrop = document.getElementById('app-modal');
    if (backdrop) backdrop.classList.remove('open');
  }

  // Full-Screen Image Lightbox
  function openLightbox(images, startIndex = 0, caption = '') {
    let idx = startIndex;
    function renderBox() {
      const src = images[idx] || '';
      openModal({
        title: caption ? `${caption} (${idx + 1} / ${images.length})` : `Project Image (${idx + 1} / ${images.length})`,
        wide: true,
        bodyHtml: `
          <div style="text-align:center;background:#0F172A;border-radius:6px;padding:12px;">
            <img src="${esc(src)}" alt="Full preview" style="max-height:66vh;margin:0 auto;border-radius:4px;object-fit:contain;">
          </div>
          ${images.length > 1 ? `
            <div class="flex-between mt-12">
              <button class="btn btn-outline btn-sm" id="lb-prev">&larr; Previous</button>
              <span class="text-sm text-muted">Image ${idx + 1} of ${images.length}</span>
              <button class="btn btn-outline btn-sm" id="lb-next">Next &rarr;</button>
            </div>
          ` : ''}
        `,
        footerHtml: `<button class="btn btn-primary btn-sm" onclick="ApexUI.closeModal()">Close Preview</button>`
      });
      const prev = document.getElementById('lb-prev');
      const next = document.getElementById('lb-next');
      if (prev) prev.onclick = () => { idx = (idx - 1 + images.length) % images.length; renderBox(); };
      if (next) next.onclick = () => { idx = (idx + 1) % images.length; renderBox(); };
    }
    renderBox();
  }

  // WhatsApp Sharing Demonstration Modal (Explicitly notes PDF link approach)
  function openWhatsAppShareDemo({ customerName, customerPhone, docType, docNumber, totalAmount, summaryText }) {
    const cleanPhone = String(customerPhone || '').replace(/\D/g, '');
    const shareUrl = `https://docs.siddeshwariglassalu.demo/share/${encodeURIComponent(docNumber)}.pdf?token=demo94a2`;
    const message =
`Hello ${customerName || 'Sir/Madam'},

Greetings from *${ApexApp.state.settings.companyName}*!
Please find your *${docType}* details below:

• ${docType} No: *${docNumber}*
• Total Amount: *${ApexData.formatINR(totalAmount)}* (Illustrative Demo)
• Summary: ${summaryText}

Secure PDF Download Link:
${shareUrl}

Please let us know if you would like any revisions.
Thank you!`;

    const waHref = `https://wa.me/${cleanPhone ? '91' + cleanPhone.slice(-10) : ApexApp.state.settings.whatsapp}?text=${encodeURIComponent(message)}`;

    openModal({
      title: `Share ${docType} on WhatsApp (Prototype Demonstration)`,
      bodyHtml: `
        <div class="demo-banner mb-16">
          <div>
            <strong>Integration Architecture Note:</strong> Standard WhatsApp URLs cannot attach local PDF files directly. In production, the Java Spring Boot backend generates a secure PDF URL and shares it cleanly in the pre-filled WhatsApp message.
          </div>
        </div>
        <div class="form-group mb-12">
          <label class="form-label">Recipient WhatsApp Number</label>
          <input class="form-control" id="wa-phone-input" value="${esc(cleanPhone ? '+91 ' + cleanPhone.slice(-10) : '+' + ApexApp.state.settings.whatsapp)}">
        </div>
        <div class="form-group mb-12">
          <label class="form-label">Shareable Secure PDF Link</label>
          <div class="flex-gap">
            <input class="form-control" readonly value="${esc(shareUrl)}" id="wa-pdf-link">
            <button class="btn btn-outline btn-sm" type="button" onclick="ApexUI.copyText('${esc(shareUrl)}', 'Shareable PDF link copied!')">Copy Link</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Pre-filled WhatsApp Message Preview</label>
          <textarea class="form-control" rows="10" id="wa-msg-preview">${esc(message)}</textarea>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ApexUI.closeModal()">Cancel</button>
        <a class="btn btn-whatsapp" href="${esc(waHref)}" target="_blank" rel="noopener" onclick="ApexUI.showToast('Opening WhatsApp Web share preview...', 'success')">
          Open WhatsApp Share
        </a>
      `
    });
  }

  function openPdfDownloadDemo({ docType, docNumber }) {
    openModal({
      title: `Download ${docType} PDF (Prototype Demonstration)`,
      bodyHtml: `
        <div class="demo-banner mb-16">
          <span><strong>Prototype PDF Export:</strong> In production, Spring Boot (iText / OpenHTMLtoPDF) renders this A4 layout to a signed PDF. In this interactive prototype, you can trigger the browser's native <strong>Save as PDF / Print</strong> dialog directly on the A4 sheet.</span>
        </div>
        <p class="text-sm text-secondary mb-12">Document Reference: <strong>${esc(docNumber)}</strong></p>
        <p class="text-sm text-secondary">Click <strong>Generate & Print PDF</strong> below, then choose <em>"Save as PDF"</em> as the destination in your browser print dialog.</p>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ApexUI.closeModal()">Close</button>
        <button class="btn btn-primary" onclick="ApexUI.closeModal(); setTimeout(() => window.print(), 150);">Generate &amp; Print PDF</button>
      `
    });
  }

  function copyText(text, toastMsg = 'Copied to clipboard!') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(toastMsg, 'success')).catch(() => showToast(toastMsg, 'success'));
    } else {
      showToast(toastMsg, 'success');
    }
  }

  function statusBadge(status) {
    const s = String(status || '');
    if (['Paid', 'Completed', 'Active', 'Accepted', 'Published'].includes(s)) {
      return `<span class="badge badge-success">${esc(s)}</span>`;
    }
    if (['Partially Paid', 'Sent', 'In Progress', 'Converted to Invoice', 'Pending'].includes(s)) {
      return `<span class="badge badge-navy">${esc(s)}</span>`;
    }
    if (['Draft', 'Unpublished', 'Inactive'].includes(s)) {
      return `<span class="badge badge-silver">${esc(s)}</span>`;
    }
    if (['Unpaid', 'Rejected', 'Expired'].includes(s)) {
      return `<span class="badge badge-danger">${esc(s)}</span>`;
    }
    return `<span class="badge badge-silver">${esc(s)}</span>`;
  }

  global.ApexUI = {
    esc,
    toFeet,
    unitShort,
    round2,
    calculateGlassItem,
    calculateAluminiumItem,
    getEffectivePrice,
    getProductThicknessPrice,
    logoSVG,
    showToast,
    openModal,
    closeModal,
    openLightbox,
    openWhatsAppShareDemo,
    openPdfDownloadDemo,
    copyText,
    statusBadge
  };
})(window);
