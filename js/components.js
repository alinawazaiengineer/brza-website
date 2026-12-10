/*
  BRZA — Universal Shared Layout, State & Interactive Components
  Handles Header, Mobile Menu, Search Modal, Quick View Modal,
  Size Guide Modal, Toast Notifications, Cart & Wishlist Store, and Footer.
*/

window.BRZA = window.BRZA || {};

// SVG Icons Dictionary
BRZA.icons = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 6.1-8 11-8 11Z"/></svg>',
  heartFilled: '<svg viewBox="0 0 24 24" fill="#B88A50" stroke="#B88A50" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 6.1-8 11-8 11Z"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="#ECB84A" stroke="#ECB84A" stroke-width="1" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
};

// Utilities
BRZA.escape = str => String(str ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
BRZA.money = amount => (window.BRZA_CONFIG?.currencySymbol || "Rs. ") + Number(amount || 0).toLocaleString("en-PK");

BRZA.whatsappUrl = message => {
  const number = window.BRZA_CONFIG?.whatsappNumber || "923009681128";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

// Toast Notifications
BRZA.toast = (message, action) => {
  let toast = document.querySelector(".brza-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "brza-toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <span class="toast-dot"></span>
    <span class="toast-msg">${BRZA.escape(message)}</span>
    ${action ? `<a class="toast-action" href="${action.href}">${BRZA.escape(action.label)}</a>` : ""}
  `;
  toast.classList.add("show");
  clearTimeout(BRZA.toast.timer);
  BRZA.toast.timer = setTimeout(() => toast.classList.remove("show"), 3600);
};

// =========================================================
// Layout Templates: Header, Cart Drawer & Footer
// =========================================================
BRZA.base = () => document.body?.dataset?.base || "";

BRZA.layout = {
  DESKTOP_NAV_LINKS: [
    { key: "shop", href: "shop.html", label: "Shop" },
    { key: "collections", href: "collections.html", label: "Collections" },
    { key: "new", href: "shop.html?filter=new", label: "New Arrivals" },
    { key: "bestsellers", href: "shop.html?filter=bestsellers", label: "Bestsellers" },
    { key: "about", href: "about.html", label: "About" },
    { key: "contact", href: "contact.html", label: "Contact" }
  ],
  MOBILE_NAV_LINKS: [
    { key: "home", href: "index.html", label: "Home" },
    { key: "shop", href: "shop.html", label: "Shop All" },
    { key: "collections", href: "collections.html", label: "Collections" },
    { key: "new", href: "shop.html?filter=new", label: "New Arrivals" },
    { key: "bestsellers", href: "shop.html?filter=bestsellers", label: "Bestsellers" },
    { key: "rings", href: "shop.html?category=Rings", label: "Rings" },
    { key: "necklaces", href: "shop.html?category=Necklaces", label: "Necklaces" },
    { key: "earrings", href: "shop.html?category=Earrings", label: "Earrings" },
    { key: "bracelets", href: "shop.html?category=Bracelets", label: "Bracelets" },
    { key: "about", href: "about.html", label: "About BRZA" },
    { key: "contact", href: "contact.html", label: "Contact" }
  ],

  headerHtml(activeKey) {
    const i = BRZA.icons;
    const b = BRZA.base();
    const desktopLinks = this.DESKTOP_NAV_LINKS.map(item => `
      <a href="${b}${item.href}" class="${activeKey === item.key ? "active" : ""}" ${activeKey === item.key ? 'aria-current="page"' : ''}>${item.label}</a>
    `).join("");

    return `
      <div class="announcement-bar">
        <div class="announcement-content">
          <span>Shop Now &amp; Enjoy Free Delivery Across Pakistan!</span>
        </div>
      </div>
      <header class="luxury-header" id="luxury-header">
        <div class="header-container">
          <div class="header-left">
            <button class="icon-btn mobile-menu-btn" type="button" aria-label="Open Menu" aria-expanded="false" id="mobile-menu-trigger">
              <span class="bar"></span>
              <span class="bar"></span>
            </button>
            <a class="brand-logo" href="${b}index.html" aria-label="BRZA Luxury Jewellery Home">
              <img class="header-brand-image" src="${b}images/logo-transparent.png" alt="BRZA logo">
            </a>
          </div>

          <nav class="header-center desktop-nav" aria-label="Primary Navigation">
            ${desktopLinks}
          </nav>

          <div class="header-right">
            <button class="icon-btn" type="button" id="search-modal-trigger" aria-label="Search Collection">
              ${i.search}
            </button>
            <a class="icon-btn profile-icon-link" href="${b}account.html" aria-label="Account & Saved Preferences">
              ${i.user}
            </a>
            <a class="icon-btn wishlist-icon-link" href="${b}wishlist.html" aria-label="Saved Wishlist">
              ${i.heart}
              <span class="badge-count wishlist-count" style="display:none">0</span>
            </a>
            <button class="icon-btn cart-icon-link" type="button" id="cart-drawer-trigger" aria-label="Open Shopping Bag">
              ${i.bag}
              <span class="badge-count cart-count" style="display:none">0</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
        <div class="drawer-header">
          <span class="drawer-title">BRZA</span>
          <button class="icon-btn" id="mobile-drawer-close" aria-label="Close Menu">${i.close}</button>
        </div>
        <nav class="mobile-nav-links">
          ${this.MOBILE_NAV_LINKS.map(item => `<a href="${b}${item.href}" class="${activeKey === item.key ? "active" : ""}">${item.label}</a>`).join("")}
          <div class="drawer-divider"></div>
          <a href="${b}account.html" class="drawer-sublink">${i.user}Client Profile</a>
          <a href="${b}wishlist.html" class="drawer-sublink">${i.heart} Wishlist (<span class="wishlist-count">0</span>)</a>
          <a href="${b}cart.html" class="drawer-sublink">${i.bag} Shopping Bag (<span class="cart-count">0</span>)</a>
        </nav>
        <div class="drawer-footer">
          <p class="drawer-note">Need styling advice or bespoke inquiries?</p>
          <a class="btn btn-gold btn-full" href="#" data-whatsapp-concierge>
            ${i.whatsapp} Chat on WhatsApp
          </a>
        </div>
      </aside>

      <!-- Slide-Over Shopping Bag Drawer -->
      <div class="cart-drawer-backdrop" id="cart-drawer-backdrop"></div>
      <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping Bag Drawer">
        <div class="drawer-header">
          <span class="drawer-title">Your Bag (<span class="cart-count">0</span>)</span>
          <button class="icon-btn" id="cart-drawer-close" aria-label="Close Bag">${i.close}</button>
        </div>
        <div class="cart-drawer-body" id="cart-drawer-body"></div>
        <div class="cart-drawer-footer" id="cart-drawer-footer"></div>
      </aside>

      <!-- Search Modal Overlay -->
      <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search Products" hidden>
        <div class="search-modal-inner">
          <div class="search-bar-wrap">
            <span class="search-icon-slot">${i.search}</span>
            <input type="search" id="site-search-input" placeholder="Search rings, necklaces, earrings, bracelets..." autocomplete="off">
            <button class="icon-btn" id="search-modal-close" aria-label="Close Search">${i.close}</button>
          </div>
          <div class="search-suggestions">
            <span class="sugg-label">Popular Curations:</span>
            <button type="button" class="sugg-chip" data-search-term="Ring">Fine Rings</button>
            <button type="button" class="sugg-chip" data-search-term="Necklace">Pendants &amp; Sets</button>
            <button type="button" class="sugg-chip" data-search-term="Jhumka">Jhumkas</button>
            <button type="button" class="sugg-chip" data-search-term="Pearl">Pearl Pieces</button>
            <button type="button" class="sugg-chip" data-search-term="Bangle">Bangles &amp; Cuffs</button>
          </div>
          <div class="search-results-grid" id="search-results-grid"></div>
        </div>
      </div>

      <!-- Quick View Modal -->
      <div class="modal-backdrop" id="quickview-modal" role="dialog" aria-modal="true" aria-label="Product Quick View" hidden>
        <div class="quickview-dialog">
          <button class="modal-close-btn" id="quickview-close" aria-label="Close Modal">${i.close}</button>
          <div class="quickview-body" id="quickview-content"></div>
        </div>
      </div>

      <!-- Ring Size Guide Modal -->
      <div class="modal-backdrop" id="sizeguide-modal" role="dialog" aria-modal="true" aria-label="Ring Size Guide" hidden>
        <div class="sizeguide-dialog">
          <button class="modal-close-btn" id="sizeguide-close" aria-label="Close Size Guide">${i.close}</button>
          <div class="sizeguide-content">
            <p class="eyebrow">BRZA ATELIER GUIDE</p>
            <h2>Ring Sizing Chart</h2>
            <p>For the most accurate fit, measure the inside diameter of a ring that fits you comfortably or wrap a strip of paper around your finger joint.</p>
            <div class="table-responsive">
              <table class="sizeguide-table">
                <thead>
                  <tr><th>US Size</th><th>Diameter (mm)</th><th>Circumference (mm)</th><th>UK / Pakistan</th></tr>
                </thead>
                <tbody>
                  <tr><td>5</td><td>15.7 mm</td><td>49.3 mm</td><td>J ½</td></tr>
                  <tr><td>6</td><td>16.5 mm</td><td>51.9 mm</td><td>L ½</td></tr>
                  <tr><td>7</td><td>17.3 mm</td><td>54.4 mm</td><td>N ½</td></tr>
                  <tr><td>8</td><td>18.1 mm</td><td>57.0 mm</td><td>P ½</td></tr>
                  <tr><td>9</td><td>18.9 mm</td><td>59.5 mm</td><td>R ½</td></tr>
                  <tr><td>10</td><td>19.8 mm</td><td>62.1 mm</td><td>T ½</td></tr>
                </tbody>
              </table>
            </div>
            <div class="sizeguide-footer">
              <p>Uncertain about your size? Our WhatsApp Concierge can provide bespoke assistance.</p>
              <a class="btn btn-outline" href="#" data-whatsapp-concierge>${i.whatsapp} Message Sizing Specialist</a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  footerHtml() {
    const i = BRZA.icons;
    const b = BRZA.base();
    const year = new Date().getFullYear();

    return `
      <footer class="luxury-footer">
        <div class="footer-top-strip">
          <div class="container strip-grid">
            <div class="strip-item">
              <span class="strip-icon">${i.truck}</span>
              <div>
                <strong>Insured Pakistan Shipping</strong>
                <p>Complimentary over Rs. 5,000</p>
              </div>
            </div>
            <div class="strip-item">
              <span class="strip-icon">${i.box}</span>
              <div>
                <strong>Heirloom Box Packaging</strong>
                <p>Signature velvet &amp; gold embossing</p>
              </div>
            </div>
            <div class="strip-item">
              <span class="strip-icon">${i.shield}</span>
              <div>
                <strong>Inspected Before Dispatch</strong>
                <p>Carefully quality-checked pieces</p>
              </div>
            </div>
            <div class="strip-item">
              <span class="strip-icon">${i.whatsapp}</span>
              <div>
                <strong>WhatsApp Concierge</strong>
                <p>Direct styling &amp; COD support</p>
              </div>
            </div>
          </div>
        </div>

        <div class="container footer-main">
          <div class="footer-brand-col">
            <a class="brand-logo footer-logo" href="${b}index.html">
              <span class="brand-wordmark">BRZA</span>
              <span class="brand-sub">FINE JEWELLERY</span>
            </a>
            <p class="brand-bio">
              Contemporary luxury conceived for daily rituals and milestone celebrations. Carefully curated jewellery balancing modern silhouettes with timeless South Asian elegance.
            </p>
            <div class="social-links">
              <a href="${window.BRZA_CONFIG?.instagramUrl || '#'}" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>
              <span class="dot">·</span>
              <a href="${window.BRZA_CONFIG?.facebookUrl || '#'}" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>
              <span class="dot">·</span>
              <a href="#" data-whatsapp-concierge aria-label="WhatsApp Concierge">WhatsApp</a>
            </div>
          </div>

          <div class="footer-col">
            <p class="footer-heading">Collections</p>
            <ul class="footer-links">
              <li><a href="${b}shop.html?category=Rings">Fine Rings</a></li>
              <li><a href="${b}shop.html?category=Necklaces">Pendants &amp; Necklaces</a></li>
              <li><a href="${b}shop.html?category=Earrings">Earrings &amp; Jhumkas</a></li>
              <li><a href="${b}shop.html?category=Bracelets">Bracelets &amp; Bangles</a></li>
              <li><a href="${b}shop.html?filter=new">New Arrivals</a></li>
              <li><a href="${b}shop.html?filter=bestsellers">Bestsellers</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <p class="footer-heading">Client Care &amp; Policies</p>
            <ul class="footer-links">
              <li><a href="${b}pages/faqs.html">FAQs</a></li>
              <li><a href="${b}pages/shipping-policy.html">Shipping Policy</a></li>
              <li><a href="${b}pages/tracking-information.html">Tracking Information</a></li>
              <li><a href="${b}pages/returns-exchange-policy.html">Returns &amp; Exchange</a></li>
              <li><a href="${b}pages/privacy-policy.html">Privacy Policy</a></li>
              <li><a href="${b}pages/terms-conditions.html">Terms &amp; Conditions</a></li>
              <li><a href="#" id="open-sizeguide-btn">Ring Size Guide</a></li>
            </ul>
          </div>

          <div class="footer-col footer-newsletter-col">
            <p class="footer-heading">The BRZA Circle</p>
            <p class="newsletter-desc">Subscribe for early previews of new editions and seasonal styling notes. (Demo signup)</p>
            <form class="newsletter-form" id="footer-newsletter-form">
              <input type="email" placeholder="Your email address" required aria-label="Email address for newsletter">
              <button type="submit" class="btn btn-gold btn-sm">Join</button>
            </form>
            <div class="payment-methods">
              <span class="pay-chip">Cash on Delivery</span>
              <span class="pay-chip">Bank Transfer</span>
              <span class="pay-chip">JazzCash</span>
              <span class="pay-chip">Easypaisa</span>
            </div>
          </div>
        </div>

        <div class="container footer-bottom">
          <p>© ${year} BRZA Jewellery (Brza.Pk). All rights reserved.</p>
          <p>Pakistan Nationwide Delivery · WhatsApp Order Concierge</p>
        </div>
      </footer>

      <!-- Floating WhatsApp Concierge Widget -->
      <a class="whatsapp-float-btn" href="#" data-whatsapp-concierge aria-label="Chat with BRZA Concierge on WhatsApp">
        <span class="wa-tooltip">Order Now</span>
        ${i.whatsapp}
      </a>
    `;
  },

  init(activePageKey) {
    const headerPlaceholder = document.getElementById("site-header");
    const footerPlaceholder = document.getElementById("site-footer");

    if (headerPlaceholder) headerPlaceholder.innerHTML = this.headerHtml(activePageKey);
    if (footerPlaceholder) footerPlaceholder.innerHTML = this.footerHtml();

    this.bindEvents();
    BRZA.cart.updateBadges();
    BRZA.wishlist.updateBadges();
  },

  bindEvents() {
    const header = document.getElementById("luxury-header");

    // Scroll header background blur transition
    const isHomePage = document.body.dataset.page === "home";
    const revealHomeHeader = () => {
      if (isHomePage) header?.classList.add("is-visible");
    };
    const handleScroll = () => {
      if (!header) return;
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
      if (isHomePage) {
        header.classList.toggle("is-visible", window.scrollY > 0);
      }

      const heroLogo = document.querySelector(".home-hero-logo");
      const headerLogo = header.querySelector(".header-brand-image");
      if (document.body.dataset.page === "home" && heroLogo && headerLogo) {
        const progress = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.55)));
        const target = headerLogo.getBoundingClientRect();
        const offsetX = target.left + target.width / 2 - window.innerWidth / 2;
        const headerOffset = header.classList.contains("scrolled") ? 0 : header.getBoundingClientRect().height;
        const offsetY = target.top + headerOffset + target.height / 2 - window.innerHeight / 2;
        const targetScale = headerLogo.offsetWidth / heroLogo.offsetWidth;
        const scale = 1 + (targetScale - 1) * progress;

        heroLogo.style.transform = `translate(calc(-50% + ${offsetX * progress}px), calc(-50% + ${offsetY * progress}px)) scale(${scale})`;
        heroLogo.style.opacity = String(1 - progress);
        headerLogo.style.opacity = String(progress);
        document.getElementById("scrolly-section")?.style.setProperty("--hero-copy-opacity", String(Math.max(0, 1 - progress * 5)));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    if (isHomePage) {
      window.addEventListener("pointermove", event => {
        if (header && event.clientY <= header.offsetHeight) revealHomeHeader();
      }, { passive: true });
      window.addEventListener("pointerdown", revealHomeHeader, { once: true, passive: true });
      header?.addEventListener("focusin", revealHomeHeader);
    }
    handleScroll();

    // Mobile menu toggle
    const menuBtn = document.getElementById("mobile-menu-trigger");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    const closeBtn = document.getElementById("mobile-drawer-close");

    const toggleMenu = (open) => {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      document.body.classList.toggle("no-scroll", open);
      menuBtn?.setAttribute("aria-expanded", String(open));
    };

    menuBtn?.addEventListener("click", () => toggleMenu(true));
    closeBtn?.addEventListener("click", () => toggleMenu(false));
    backdrop?.addEventListener("click", () => toggleMenu(false));

    // Slide-over Cart Drawer
    document.getElementById("cart-drawer-trigger")?.addEventListener("click", () => BRZA.cart?.openDrawer());
    document.getElementById("cart-drawer-close")?.addEventListener("click", () => BRZA.cart?.closeDrawer());
    document.getElementById("cart-drawer-backdrop")?.addEventListener("click", () => BRZA.cart?.closeDrawer());

    // WhatsApp Concierge Links
    document.querySelectorAll("[data-whatsapp-concierge]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const msg = "Assalam-o-Alaikum BRZA Concierge. I am browsing your fine jewellery collection and would appreciate styling advice and assistance with ordering.";
        window.open(BRZA.whatsappUrl(msg), "_blank", "noopener");
      });
    });

    // Search Modal
    const searchTrigger = document.getElementById("search-modal-trigger");
    const searchOverlay = document.getElementById("search-overlay");
    const searchClose = document.getElementById("search-modal-close");
    const searchInput = document.getElementById("site-search-input");
    const searchResultsGrid = document.getElementById("search-results-grid");

    const openSearch = () => {
      if (!searchOverlay) return;
      searchOverlay.hidden = false;
      document.body.classList.add("no-scroll");
      setTimeout(() => searchInput?.focus(), 150);
      renderSearchResults("");
    };

    const closeSearch = () => {
      if (!searchOverlay) return;
      searchOverlay.hidden = true;
      document.body.classList.remove("no-scroll");
      if (searchInput) searchInput.value = "";
    };

    searchTrigger?.addEventListener("click", openSearch);
    searchClose?.addEventListener("click", closeSearch);
    searchOverlay?.addEventListener("click", (e) => {
      if (e.target === searchOverlay) closeSearch();
    });

    const renderSearchResults = (query) => {
      if (!searchResultsGrid) return;
      const q = query.trim().toLowerCase();
      let matched = PRODUCTS;
      if (q) {
        matched = PRODUCTS.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }

      if (!matched.length) {
        searchResultsGrid.innerHTML = `
          <div class="search-empty">
            <p>No exquisite pieces matching "${BRZA.escape(query)}".</p>
            <p class="muted">Try searching for "Solitaire", "Hoops", or "18k Gold".</p>
          </div>
        `;
        return;
      }

      searchResultsGrid.innerHTML = matched.slice(0, 6).map(product => `
        <article class="search-result-card">
          <a href="product.html?id=${product.id}" class="search-thumb">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
          </a>
          <div class="search-info">
            <span class="search-cat">${product.category}</span>
            <a href="product.html?id=${product.id}" class="search-name">${product.name}</a>
            <span class="search-price">${BRZA.money(product.price)}</span>
            <button class="btn btn-outline btn-xs" data-quickview="${product.id}">Quick View</button>
          </div>
        </article>
      `).join("");

      BRZA.bindCardEvents(searchResultsGrid);
    };

    searchInput?.addEventListener("input", (e) => renderSearchResults(e.target.value));

    document.querySelectorAll(".sugg-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const term = chip.getAttribute("data-search-term") || "";
        if (searchInput) {
          searchInput.value = term;
          renderSearchResults(term);
        }
      });
    });

    // Size Guide Modal
    const sizeguideModal = document.getElementById("sizeguide-modal");
    const sizeguideClose = document.getElementById("sizeguide-close");
    const openSizeguideBtn = document.getElementById("open-sizeguide-btn");

    const toggleSizeguide = (open) => {
      if (!sizeguideModal) return;
      sizeguideModal.hidden = !open;
      document.body.classList.toggle("no-scroll", open);
    };
    BRZA.openSizeGuide = () => toggleSizeguide(true);

    openSizeguideBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      toggleSizeguide(true);
    });
    sizeguideClose?.addEventListener("click", () => toggleSizeguide(false));
    sizeguideModal?.addEventListener("click", (e) => {
      if (e.target === sizeguideModal) toggleSizeguide(false);
    });

    // Quick View Modal
    const qvModal = document.getElementById("quickview-modal");
    const qvClose = document.getElementById("quickview-close");
    qvClose?.addEventListener("click", () => {
      if (qvModal) qvModal.hidden = true;
      document.body.classList.remove("no-scroll");
    });
    qvModal?.addEventListener("click", (e) => {
      if (e.target === qvModal) {
        qvModal.hidden = true;
        document.body.classList.remove("no-scroll");
      }
    });

    // Footer Newsletter Form
    const newsletterForm = document.getElementById("footer-newsletter-form");
    newsletterForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      BRZA.toast("Welcome to the BRZA Circle. Use code 'BRZA10' for 10% off your order.");
      newsletterForm.reset();
    });

    // Global ESC key listener to close modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        toggleMenu(false);
        BRZA.cart?.closeDrawer();
        closeSearch();
        toggleSizeguide(false);
        if (qvModal) {
          qvModal.hidden = true;
          document.body.classList.remove("no-scroll");
        }
      }
    });
  }
};

// =========================================================
// Product Card Component Generator & Event Binder
// =========================================================
BRZA.renderProductCard = (product) => {
  const isFav = BRZA.wishlist.has(product.id);
  const heartIcon = isFav ? BRZA.icons.heartFilled : BRZA.icons.heart;

  return `
    <article class="luxury-product-card" data-product-id="${product.id}">
      <div class="card-image-wrap">
        <a href="product.html?id=${product.id}" class="card-img-link" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name} — BRZA Luxury Jewellery" loading="lazy">
        </a>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="wishlist-btn ${isFav ? "active" : ""}" type="button" data-wishlist-toggle="${product.id}" aria-label="Save to Wishlist">
          ${heartIcon}
        </button>
        <button class="quickview-pill-btn" type="button" data-quickview="${product.id}">
          ${BRZA.icons.eye} Quick View
        </button>
      </div>
      <div class="card-content">
        <span class="card-category">${product.category}</span>
        <h3 class="card-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="card-rating">
          <span class="stars">${"★".repeat(Math.floor(product.rating))}</span>
          <span class="rating-num">${product.rating}</span>
          <span class="review-count">(${product.reviewCount})</span>
        </div>
        <p class="card-description">${BRZA.escape(product.description)}</p>
        <div class="card-pricing">
          <span class="current-price">${BRZA.money(product.price)}</span>
          ${product.oldPrice ? `<span class="old-price">${BRZA.money(product.oldPrice)}</span>` : ""}
        </div>
        <div class="card-actions">
          ${product.sizes ? `
            <a href="product.html?id=${product.id}" class="btn btn-outline btn-full btn-sm">Select Size</a>
          ` : `
            <button class="btn btn-gold btn-full btn-sm" type="button" data-quick-add="${product.id}">
              Add to Bag
            </button>
          `}
        </div>
      </div>
    </article>
  `;
};

BRZA.bindCardEvents = (container = document) => {
  // Wishlist toggle buttons
  container.querySelectorAll("[data-wishlist-toggle]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute("data-wishlist-toggle");
      BRZA.wishlist.toggle(id);
    });
  });

  // Quick Add buttons
  container.querySelectorAll("[data-quick-add]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute("data-quick-add");
      BRZA.cart.add(id, 1, null);
    });
  });

  // Quick View buttons
  container.querySelectorAll("[data-quickview]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute("data-quickview");
      BRZA.openQuickView(id);
    });
  });
};

BRZA.openQuickView = (productId) => {
  const product = PRODUCTS.find(p => p.id === String(productId));
  if (!product) return;

  const modal = document.getElementById("quickview-modal");
  const content = document.getElementById("quickview-content");
  if (!modal || !content) return;
  const images = Array.from(new Set(product.gallery && product.gallery.length ? product.gallery : [product.image]));

  content.innerHTML = `
    <div class="qv-grid">
      <div class="qv-gallery">
        <div class="qv-image-stage">
          <img src="${images[0]}" alt="${product.name}" class="qv-main-img">
        </div>
        ${images.length > 1 ? `
          <div class="qv-thumbs" role="group" aria-label="Product images">
            ${images.map((image, index) => `
              <button type="button" class="qv-thumb${index === 0 ? " active" : ""}" data-image="${image}" aria-label="View image ${index + 1} of ${images.length}" aria-pressed="${index === 0}">
                <img src="${image}" alt="" loading="lazy">
              </button>
            `).join("")}
          </div>
        ` : ""}
      </div>
      <div class="qv-details">
        <span class="eyebrow">${product.category} · ${product.collection || "FINE EDIT"}</span>
        <h2 class="qv-title">${product.name}</h2>
        <div class="card-rating" style="margin-bottom:12px;">
          <span class="stars">${"★".repeat(Math.floor(product.rating))}</span>
          <span class="rating-num">${product.rating}</span>
          <span class="review-count">(${product.reviewCount} Collector Reviews)</span>
        </div>
        <div class="card-pricing" style="margin-bottom:18px;">
          <span class="current-price" style="font-size:1.6rem">${BRZA.money(product.price)}</span>
          ${product.oldPrice ? `<span class="old-price">${BRZA.money(product.oldPrice)}</span>` : ""}
        </div>
        <p class="qv-desc">${product.description}</p>
        
        ${product.sizes ? `
          <div class="qv-size-selector">
            <div class="size-label-row">
              <label>Select Ring Size (US):</label>
              <button type="button" class="text-link text-xs" id="qv-size-guide-btn">Size Guide ↗</button>
            </div>
            <div class="size-pills" id="qv-size-pills">
              ${product.sizes.map((s, idx) => `
                <button type="button" class="size-pill ${idx === 0 ? "active" : ""}" data-size="${s}">${s}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="qv-qty-row">
          <label>Quantity:</label>
          <div class="qty-stepper">
            <button type="button" id="qv-qty-minus">−</button>
            <input type="number" id="qv-qty-input" value="1" min="1" max="10" readonly>
            <button type="button" id="qv-qty-plus">+</button>
          </div>
        </div>

        <div class="qv-actions-row">
          <button class="btn btn-gold btn-full" id="qv-add-btn" type="button">Add to Shopping Bag</button>
          <a class="btn btn-outline btn-full" href="product.html?id=${product.id}">View Full Atelier Details ↗</a>
        </div>
      </div>
    </div>
  `;

  const qvMainImage = content.querySelector(".qv-main-img");
  const qvThumbs = content.querySelectorAll(".qv-thumb");
  qvThumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
      qvMainImage.src = thumb.dataset.image;
      qvThumbs.forEach(button => {
        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");
      });
      thumb.classList.add("active");
      thumb.setAttribute("aria-pressed", "true");
    });
  });

  let selectedSize = product.sizes ? product.sizes[0] : null;
  const pills = content.querySelectorAll("#qv-size-pills .size-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      selectedSize = pill.getAttribute("data-size");
    });
  });

  const qtyInput = content.querySelector("#qv-qty-input");
  content.querySelector("#qv-qty-minus")?.addEventListener("click", () => {
    if (qtyInput && Number(qtyInput.value) > 1) qtyInput.value = Number(qtyInput.value) - 1;
  });
  content.querySelector("#qv-qty-plus")?.addEventListener("click", () => {
    if (qtyInput && Number(qtyInput.value) < 10) qtyInput.value = Number(qtyInput.value) + 1;
  });

  content.querySelector("#qv-add-btn")?.addEventListener("click", () => {
    const qty = Number(qtyInput?.value) || 1;
    BRZA.cart.add(product.id, qty, selectedSize);
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
  });

  content.querySelector("#qv-size-guide-btn")?.addEventListener("click", () => {
    const sgModal = document.getElementById("sizeguide-modal");
    if (sgModal) sgModal.hidden = false;
  });

  modal.hidden = false;
  document.body.classList.add("no-scroll");
};
