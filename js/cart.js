/*
  BRZA — Shopping Bag Store, Slide-Over Cart Drawer & Cart Page Controller
  Persists items in localStorage under 'brza_cart_v2'.
*/
window.BRZA = window.BRZA || {};

(function () {
  const CART_KEY = "brza_cart_v2";
  const base = () => document.body?.dataset?.base || "";

  BRZA.cart = {
    get() {
      try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
      catch (e) { return []; }
    },
    save(items) {
      try { localStorage.setItem(CART_KEY, JSON.stringify(items)); }
      catch (e) { console.error("Could not save cart", e); }
      this.updateBadges();
      this.renderDrawer();
      window.dispatchEvent(new CustomEvent("brza:cart-updated", { detail: { items } }));
    },
    add(productId, quantity = 1, size = null, openDrawer = true) {
      const list = this.get();
      const product = (typeof PRODUCTS !== "undefined" ? PRODUCTS : []).find(p => p.id === String(productId));
      if (!product) return false;

      const idx = list.findIndex(item => item.id === String(productId) && (item.size || null) === (size || null));
      if (idx > -1) {
        list[idx].quantity += Number(quantity);
      } else {
        list.push({ id: String(productId), quantity: Number(quantity), size: size || null });
      }
      this.save(list);
      BRZA.toast(`"${product.name}" added to your bag`, { label: "View Bag ↗", href: `${base()}cart.html` });
      if (openDrawer) this.openDrawer();
      return true;
    },
    update(productId, quantity, size = null) {
      const list = this.get();
      const idx = list.findIndex(item => item.id === String(productId) && (item.size || null) === (size || null));
      if (idx > -1) {
        if (quantity <= 0) list.splice(idx, 1);
        else list[idx].quantity = Number(quantity);
        this.save(list);
      }
    },
    remove(productId, size = null) {
      const list = this.get().filter(item => !(item.id === String(productId) && (item.size || null) === (size || null)));
      this.save(list);
      BRZA.toast("Item removed from bag");
    },
    clear() {
      this.save([]);
    },
    count() {
      return this.get().reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    },
    subtotal() {
      const catalog = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];
      return this.get().reduce((sum, item) => {
        const p = catalog.find(prod => prod.id === item.id);
        return sum + (p ? p.price * item.quantity : 0);
      }, 0);
    },
    shippingCost(subtotal = this.subtotal()) {
      if (subtotal <= 0) return 0;
      const threshold = window.BRZA_CONFIG?.freeShippingThreshold ?? 5000;
      const standard = window.BRZA_CONFIG?.standardShippingRate ?? 250;
      return subtotal >= threshold ? 0 : standard;
    },
    updateBadges() {
      const count = this.count();
      document.querySelectorAll(".cart-count").forEach(node => {
        node.textContent = count;
        node.setAttribute("data-count", count);
        node.style.display = count > 0 ? "inline-flex" : "none";
      });
    },
    openDrawer() {
      const drawer = document.getElementById("cart-drawer");
      const backdrop = document.getElementById("cart-drawer-backdrop");
      if (!drawer || !backdrop) return;
      this.renderDrawer();
      drawer.classList.add("open");
      backdrop.classList.add("open");
      document.body.classList.add("no-scroll");
    },
    closeDrawer() {
      const drawer = document.getElementById("cart-drawer");
      const backdrop = document.getElementById("cart-drawer-backdrop");
      if (!drawer || !backdrop) return;
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      document.body.classList.remove("no-scroll");
    },
    renderDrawer() {
      const body = document.getElementById("cart-drawer-body");
      const footer = document.getElementById("cart-drawer-footer");
      if (!body || !footer) return;

      const items = this.get();
      const catalog = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];
      const b = base();

      if (items.length === 0) {
        body.innerHTML = `
          <div class="drawer-empty">
            <p class="drawer-empty-title">Your bag is currently empty</p>
            <p class="muted">Explore our curated rings, necklaces, earrings, and bracelets.</p>
            <a class="btn btn-dark btn-sm" href="${b}shop.html" style="margin-top:16px;">Explore Collection</a>
          </div>
        `;
        footer.innerHTML = "";
        return;
      }

      const sub = this.subtotal();
      const threshold = window.BRZA_CONFIG?.freeShippingThreshold ?? 5000;
      const remaining = Math.max(0, threshold - sub);
      const pct = Math.min(100, Math.round((sub / threshold) * 100));
      const shipping = this.shippingCost(sub);

      body.innerHTML = `
        <div class="drawer-shipping-bar">
          <p>${remaining === 0 ? "Complimentary insured delivery unlocked across Pakistan." : `Add <strong>${BRZA.money(remaining)}</strong> more for complimentary delivery.`}</p>
          <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="drawer-items">
          ${items.map(item => {
            const p = catalog.find(prod => prod.id === item.id);
            if (!p) return "";
            const imgSrc = p.image.startsWith("http") ? p.image : `${b}${p.image}`;
            return `
              <div class="drawer-item" data-id="${p.id}" data-size="${item.size || ""}">
                <a href="${b}product.html?id=${p.id}" class="drawer-item-thumb">
                  <img src="${imgSrc}" alt="${BRZA.escape(p.name)}">
                </a>
                <div class="drawer-item-info">
                  <a href="${b}product.html?id=${p.id}" class="drawer-item-title">${BRZA.escape(p.name)}</a>
                  ${item.size ? `<span class="drawer-item-meta">Size: ${BRZA.escape(item.size)}</span>` : ""}
                  <span class="drawer-item-price">${BRZA.money(p.price)}</span>
                  <div class="drawer-item-controls">
                    <div class="qty-stepper qty-stepper-sm">
                      <button type="button" class="drawer-qty-dec" aria-label="Decrease quantity">−</button>
                      <span>${item.quantity}</span>
                      <button type="button" class="drawer-qty-inc" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="drawer-remove-btn">Remove</button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      footer.innerHTML = `
        <div class="drawer-summary-row"><span>Subtotal</span><strong>${BRZA.money(sub)}</strong></div>
        <div class="drawer-summary-row muted"><span>Delivery</span><span>${shipping === 0 ? "Complimentary" : BRZA.money(shipping)}</span></div>
        <div class="drawer-summary-row drawer-total"><span>Estimated Total</span><strong>${BRZA.money(sub + shipping)}</strong></div>
        <div class="drawer-actions">
          <a href="${b}checkout.html" class="btn btn-gold btn-full">Proceed to Checkout</a>
          <a href="${b}cart.html" class="btn btn-outline btn-full">View Full Bag</a>
        </div>
      `;

      body.querySelectorAll(".drawer-item").forEach(row => {
        const id = row.dataset.id;
        const size = row.dataset.size || null;
        const item = items.find(i => i.id === id && (i.size || null) === size);
        const qty = item ? item.quantity : 1;
        row.querySelector(".drawer-qty-dec")?.addEventListener("click", () => this.update(id, qty - 1, size));
        row.querySelector(".drawer-qty-inc")?.addEventListener("click", () => this.update(id, qty + 1, size));
        row.querySelector(".drawer-remove-btn")?.addEventListener("click", () => this.remove(id, size));
      });
    }
  };

  window.initCartPage = function () {
    const container = document.getElementById("cart-content");
    if (!container) return;

    const renderCart = () => {
      const items = BRZA.cart.get();
      if (items.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <h2>Your shopping bag is empty</h2>
            <p class="muted" style="margin:12px 0 24px;">Explore our curated rings, necklaces, earrings, and bracelets.</p>
            <a class="btn btn-gold" href="shop.html">Continue Shopping ↗</a>
          </div>
        `;
        return;
      }

      const sub = BRZA.cart.subtotal();
      const shipping = BRZA.cart.shippingCost(sub);
      const total = sub + shipping;

      container.innerHTML = `
        <div class="cart-grid">
          <div class="cart-items-col">
            ${items.map(item => {
              const p = PRODUCTS.find(prod => prod.id === item.id);
              if (!p) return "";
              return `
                <div class="cart-item" data-id="${p.id}" data-size="${item.size || ""}">
                  <a href="product.html?id=${p.id}" class="cart-item-img">
                    <img src="${p.image}" alt="${BRZA.escape(p.name)}">
                  </a>
                  <div class="cart-item-details">
                    <span class="eyebrow" style="font-size:0.7rem;">${BRZA.escape(p.category)}</span>
                    <a href="product.html?id=${p.id}" class="cart-item-title">${BRZA.escape(p.name)}</a>
                    ${item.size ? `<p class="cart-item-size">Size: ${BRZA.escape(item.size)}</p>` : ""}
                    <p class="cart-item-price">${BRZA.money(p.price)}</p>
                  </div>
                  <div class="cart-item-actions">
                    <div class="qty-stepper">
                      <button type="button" class="cart-qty-dec" aria-label="Decrease quantity">−</button>
                      <span class="cart-qty-val">${item.quantity}</span>
                      <button type="button" class="cart-qty-inc" aria-label="Increase quantity">+</button>
                    </div>
                    <p class="cart-item-line-total">${BRZA.money(p.price * item.quantity)}</p>
                    <button type="button" class="cart-remove-btn" aria-label="Remove ${BRZA.escape(p.name)}">Remove</button>
                  </div>
                </div>
              `;
            }).join("")}
            <div style="margin-top:16px;">
              <a href="shop.html" class="text-link">← Continue Shopping</a>
            </div>
          </div>

          <aside class="cart-summary-card">
            <h3>Order Summary</h3>
            <div class="summary-row"><span>Subtotal</span><span>${BRZA.money(sub)}</span></div>
            <div class="summary-row"><span>Nationwide Delivery</span><span>${shipping === 0 ? "Complimentary" : BRZA.money(shipping)}</span></div>
            <p class="muted" style="font-size:0.8rem; margin-bottom:16px;">
              ${shipping === 0 ? "You qualify for complimentary insured delivery across Pakistan." : `Add ${BRZA.money((window.BRZA_CONFIG?.freeShippingThreshold ?? 5000) - sub)} more for complimentary delivery.`}
            </p>
            <div class="summary-divider"></div>
            <div class="summary-row summary-total"><span>Total</span><strong>${BRZA.money(total)}</strong></div>
            <a href="checkout.html" class="btn btn-gold btn-full" style="margin-top:20px;">Proceed to Checkout</a>
            <p class="muted" style="font-size:0.78rem; text-align:center; margin-top:12px;">
              Cash on Delivery & WhatsApp Order Confirmation across Pakistan.
            </p>
          </aside>
        </div>
      `;

      container.querySelectorAll(".cart-item").forEach(row => {
        const id = row.dataset.id;
        const size = row.dataset.size || null;
        const item = items.find(i => i.id === id && (i.size || null) === size);
        const qty = item ? item.quantity : 1;
        row.querySelector(".cart-qty-dec")?.addEventListener("click", () => { BRZA.cart.update(id, qty - 1, size); renderCart(); });
        row.querySelector(".cart-qty-inc")?.addEventListener("click", () => { BRZA.cart.update(id, qty + 1, size); renderCart(); });
        row.querySelector(".cart-remove-btn")?.addEventListener("click", () => { BRZA.cart.remove(id, size); renderCart(); });
      });
    };

    renderCart();
    window.addEventListener("brza:cart-updated", renderCart);
  };
})();
