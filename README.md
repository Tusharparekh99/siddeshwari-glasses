# Siddeshwari Glass & Aluminium Co. — UI/UX Website & Admin CRM Prototype

An interactive, responsive **UI/UX prototype** built for an architectural Glass Products and Aluminium Sections business—designed for client approval prior to full-stack development (target production stack: **React.js**, **Java Spring Boot**, **MySQL/PostgreSQL**, **PDF Generation**, and **WhatsApp Sharing**).

> **Note:** This repository contains the frontend interactive UI/UX prototype powered by realistic illustrative sample data and `localStorage` persistence. Backend APIs and database integrations are intentionally omitted at this design stage.

---

## ✨ Key Highlights

### Public Business Website
- **Architectural Glassmorphic Design:** Split-glass curtain opening animation, fixed glass skyscraper backdrop, frosted translucent cards, Bento grid layout, scroll-reveal transitions, and tactile click ripple effects.
- **Sticky Responsive Navigation:** Full-width frosted header with mobile hamburger drawer across Desktop, Tablet, and Mobile viewports.
- **Product Catalogue & Details:** Search and filter by category (Glass Products / Aluminium Sections), subcategory, thickness, size, and sorting, with illustrative pricing badges and enquiry actions.
- **Previous Work / Project Portfolio:** Filterable gallery (`Glass Work`, `Aluminium Work`, `Combined Glass & Aluminium Work`) displaying only published projects while keeping private customer data confidential, plus a multi-image gallery with full-screen lightbox preview.
- **About Us & Contact Us:** Company overview, service capabilities, and interactive enquiry form.

### Admin & CRM Portal
- **Dashboard Overview:** 7 KPI stat cards, animated growing monthly sales bar chart, quotation pipeline breakdown, and recent activity tables.
- **Glass & Aluminium Price Calculators:** Convert **Feet**, **Inches**, and **Millimetres** into `sq. ft.` (Glass) or `running ft.` (Aluminium) with live validation, multi-item lists, and direct transfer to the Quotation Builder.
- **Combined Quotation & A4 Invoice Workflow:**
  - Combine multiple Glass Products, Aluminium Sections, and Custom items in one quotation.
  - Auto-populate existing registered customers or register new customers inline (with duplicate mobile number detection).
  - Manage Labour, Installation, Transportation, Other Charges, Discounts, and GST.
  - Convert quotations into printable A4 **Tax Invoices** with auto-calculated **Amount in Words**, UPI/Bank details, PDF print/export demo, and WhatsApp share preview with a shareable PDF link.
- **Customer Relationship Management (CRM):** Customer directory with search/filtering/pagination and individual customer profiles featuring 6 history tabs (`Overview`, `Quotations`, `Invoices`, `Projects`, `Payments`, `Notes`).
- **Catalog, Portfolio, Pricing & Category Management:** Add/edit products, upload multiple project images (stored separately from product images), dynamically create categories/subcategories, record invoice payments with live balance updates, and simulate Owner vs. Staff pricing/editing permissions.

---

## 🚀 Running the Prototype

### Option 1: Open Directly
Double-click `index.html` in any modern browser.

### Option 2: Run with a Local Server
```bash
npx serve .
```
Then open the displayed `localhost` URL in your browser. Use the top **Prototype Presenter Bar** to jump directly to any screen, preview **Desktop / Tablet / Mobile** viewports, replay the opening animation, or reset demo data.

---

## 📁 Project Structure

```text
glass-aluminium-prototype/
├── index.html                 # Entry point, opening curtain & modal shells
├── css/
│   └── styles.css             # Glassmorphism design system, responsive layout & animations
├── js/
│   ├── data.js                # Illustrative sample data, localStorage persistence & totals
│   ├── helpers.js             # Unit conversions, math, lightbox, PDF & WhatsApp modals
│   ├── public.js              # Public pages & Glass/Aluminium calculators
│   ├── quotation-invoice.js   # Combined Quotation Builder & A4 Invoice Preview
│   ├── admin.js               # Admin Dashboard, CRM, Portfolio, Pricing & Payment modules
│   └── app.js                 # Router, presenter bar, click ripples & page animations
└── assets/
    └── images/                # Architectural glass & aluminium visual assets
```
