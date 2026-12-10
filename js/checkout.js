/*
  BRZA — Checkout & WhatsApp Order Confirmation Controller
  Supports Pakistan cities, promo codes, editable delivery details,
  validation, and pre-filled WhatsApp Business order messages.
*/
window.initCheckoutPage = function () {
  const container = document.getElementById("checkout-content");
  if (!container) return;

  const items = BRZA.cart.get();
  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Your bag is empty</h2>
        <p class="muted" style="margin:12px 0 24px;">Add your favourite pieces before proceeding to checkout.</p>
        <a href="shop.html" class="btn btn-gold">Explore Collection ↗</a>
      </div>
    `;
    return;
  }

  let appliedPromo = null;
  const cities = window.BRZA_CONFIG?.pakistanCities || ["Lahore", "Karachi", "Islamabad", "Rawalpindi"];

  const calcTotals = () => {
    const subtotal = BRZA.cart.subtotal();
    const shipping = BRZA.cart.shippingCost(subtotal);
    let discount = 0;
    if (appliedPromo) {
      discount = appliedPromo.type === "percent"
        ? Math.round(subtotal * (appliedPromo.value / 100))
        : Math.min(subtotal, appliedPromo.value);
    }
    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, shipping, discount, total };
  };

  const renderSummary = () => {
    const summaryEl = document.getElementById("checkout-summary-box");
    if (!summaryEl) return;
    const { subtotal, shipping, discount, total } = calcTotals();
    const catalog = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];

    summaryEl.innerHTML = `
      <h3>Order Summary (${BRZA.cart.count()} items)</h3>
      <div class="checkout-items-list">
        ${items.map(item => {
          const p = catalog.find(prod => prod.id === item.id);
          if (!p) return "";
          return `
            <div class="checkout-item-row">
              <img src="${p.image}" alt="${BRZA.escape(p.name)}">
              <div class="checkout-item-meta">
                <strong>${BRZA.escape(p.name)}</strong>
                <span>Qty: ${item.quantity}${item.size ? ` · Size: ${BRZA.escape(item.size)}` : ""}</span>
              </div>
              <span class="checkout-item-price">${BRZA.money(p.price * item.quantity)}</span>
            </div>
          `;
        }).join("")}
      </div>

      <div class="promo-row">
        <input type="text" id="promo-code-input" placeholder="Promo code (e.g. BRZA10)" value="${appliedPromo ? BRZA.escape(appliedPromo.code) : ""}" aria-label="Promo code">
        <button type="button" id="apply-promo-btn" class="btn btn-outline btn-sm">Apply</button>
      </div>
      ${appliedPromo ? `<p class="promo-applied-msg">Applied: ${BRZA.escape(appliedPromo.label)} (−${BRZA.money(discount)})</p>` : ""}

      <div class="summary-divider"></div>
      <div class="summary-row"><span>Subtotal</span><span>${BRZA.money(subtotal)}</span></div>
      ${discount > 0 ? `<div class="summary-row"><span>Promo Discount</span><span>−${BRZA.money(discount)}</span></div>` : ""}
      <div class="summary-row"><span>Delivery Charges</span><span>${shipping === 0 ? "Complimentary" : BRZA.money(shipping)}</span></div>
      <div class="summary-divider"></div>
      <div class="summary-row summary-total"><span>Grand Total</span><strong>${BRZA.money(total)}</strong></div>
    `;

    document.getElementById("apply-promo-btn")?.addEventListener("click", () => {
      const code = (document.getElementById("promo-code-input")?.value || "").trim().toUpperCase();
      const promos = window.BRZA_CONFIG?.promoCodes || {};
      if (promos[code]) {
        appliedPromo = { ...promos[code], code };
        BRZA.toast(`Promo code ${code} applied`);
        renderSummary();
      } else {
        appliedPromo = null;
        BRZA.toast("Invalid promo code");
        renderSummary();
      }
    });
  };

  container.innerHTML = `
    <div class="checkout-grid">
      <form class="checkout-form-card" id="checkout-form" novalidate>
        <h3>Delivery Information</h3>
        <p class="muted" style="margin-bottom:20px; font-size:0.9rem;">Orders are confirmed directly via our official BRZA WhatsApp concierge. Cash on Delivery (COD) and Bank Transfer options are coordinated upon confirmation.</p>

        <div class="form-row-2">
          <div class="form-group">
            <label for="co-name">Full Name *</label>
            <input type="text" id="co-name" name="name" required placeholder="e.g. Ayesha Khan">
          </div>
          <div class="form-group">
            <label for="co-phone">Mobile / WhatsApp Number *</label>
            <input type="tel" id="co-phone" name="phone" required placeholder="0300 1234567">
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label for="co-city">City *</label>
            <select id="co-city" name="city" required>
              <option value="">Select your city</option>
              ${cities.map(c => `<option value="${BRZA.escape(c)}">${BRZA.escape(c)}</option>`).join("")}
              <option value="Other">Other City in Pakistan</option>
            </select>
          </div>
          <div class="form-group">
            <label for="co-payment">Preferred Payment Method</label>
            <select id="co-payment" name="payment">
              <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
              <option value="Bank Transfer / IBFT">Bank Transfer / IBFT</option>
              <option value="JazzCash / Easypaisa">JazzCash / Easypaisa</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="co-address">Complete Delivery Address *</label>
          <textarea id="co-address" name="address" rows="3" required placeholder="House/Flat No., Street, Sector/Phase, Landmark"></textarea>
        </div>

        <div class="form-group">
          <label for="co-notes">Order or Gift Notes (Optional)</label>
          <input type="text" id="co-notes" name="notes" placeholder="e.g. Gift message or preferred delivery window">
        </div>

        <div id="checkout-error" class="form-error" role="alert" style="display:none;"></div>

        <button type="submit" class="btn btn-gold btn-full" style="margin-top:8px;">
          ${BRZA.icons.whatsapp} Confirm Order via WhatsApp
        </button>

        <p class="muted" style="font-size:0.78rem; margin-top:12px; text-align:center;">
          Online card payment gateway is not enabled on this storefront yet; payment &amp; dispatch are confirmed personally on WhatsApp.
        </p>
      </form>

      <aside class="checkout-summary-card" id="checkout-summary-box"></aside>
    </div>
  `;

  renderSummary();

  const form = document.getElementById("checkout-form");
  const errorBox = document.getElementById("checkout-error");

  form?.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("co-name").value.trim();
    const phone = document.getElementById("co-phone").value.trim();
    const city = document.getElementById("co-city").value.trim();
    const address = document.getElementById("co-address").value.trim();
    const payment = document.getElementById("co-payment").value.trim();
    const notes = document.getElementById("co-notes").value.trim();

    const digits = phone.replace(/\D/g, "");
    if (!name || digits.length < 10 || !city || !address) {
      errorBox.textContent = "Please complete your full name, valid 10+ digit contact number, city, and delivery address.";
      errorBox.style.display = "block";
      return;
    }
    errorBox.style.display = "none";

    const { subtotal, shipping, discount, total } = calcTotals();
    const catalog = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];
    const lines = items.map((item, idx) => {
      const p = catalog.find(prod => prod.id === item.id);
      if (!p) return "";
      const variation = item.size ? ` (Size: ${item.size})` : "";
      return `${idx + 1}. ${p.name}${variation} × ${item.quantity} — ${BRZA.money(p.price * item.quantity)}`;
    }).filter(Boolean);

    const msg = [
      `*NEW ORDER REQUEST — BRZA (Brza.Pk)*`,
      ``,
      `*Customer Details*`,
      `Name: ${name}`,
      `Contact: ${phone}`,
      `City: ${city}`,
      `Address: ${address}`,
      `Payment Preference: ${payment}`,
      notes ? `Notes: ${notes}` : null,
      ``,
      `*Order Items*`,
      ...lines,
      ``,
      `Subtotal: ${BRZA.money(subtotal)}`,
      discount > 0 ? `Promo (${appliedPromo.code}): -${BRZA.money(discount)}` : null,
      `Delivery Charges: ${shipping === 0 ? "Complimentary" : BRZA.money(shipping)}`,
      `*Grand Total: ${BRZA.money(total)}*`
    ].filter(line => line !== null).join("\n");

    const url = BRZA.whatsappUrl(msg);
    window.open(url, "_blank", "noopener");
    BRZA.toast("Opening WhatsApp with your order summary…");
  });
};
