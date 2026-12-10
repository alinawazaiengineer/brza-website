/*
  BRZA — Product Detail Page Controller
  Gallery navigation, interactive hover/lightbox zoom, size & quantity selection,
  Add to Cart, Buy Now, expandable care/delivery/returns info, reviews & related items.
*/
window.initProductPage = function () {
  const container = document.getElementById("product-detail-container");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "1";
  const catalog = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];
  const product = catalog.find(p => p.id === String(id)) || catalog[0];

  if (!product) {
    container.innerHTML = `<div class="empty-state"><h2>Piece not found</h2><a href="shop.html" class="btn btn-gold" style="margin-top:16px;">Return to Shop</a></div>`;
    return;
  }

  document.title = `${product.name} — BRZA Fine Jewellery`;

  const images = (product.gallery && product.gallery.length) ? product.gallery : [product.image];
  const isFav = BRZA.wishlist.has(product.id);
  const i = BRZA.icons;

  const sizesHtml = product.sizes ? `
    <div class="pdp-option-group">
      <div class="pdp-option-head">
        <span class="option-label">Select Size</span>
        ${product.category === "Rings" ? `<button type="button" class="text-link-sm" id="pdp-size-guide-btn">Ring Size Guide</button>` : ""}
      </div>
      <div class="size-pills" id="pdp-size-pills">
        ${product.sizes.map((s, idx) => `<button type="button" class="size-pill${idx === 0 ? " active" : ""}" data-size="${BRZA.escape(s)}">${BRZA.escape(s)}</button>`).join("")}
      </div>
    </div>
  ` : "";

  const detailsList = (product.details || []).map(d => `<li>${BRZA.escape(d)}</li>`).join("");

  const sampleReviews = (typeof INITIAL_REVIEWS !== "undefined" ? INITIAL_REVIEWS : [])
    .slice(0, 3)
    .map(r => `
      <article class="pdp-review-card">
        <div class="test-stars">${"★".repeat(r.rating)}</div>
        <h4 class="test-title">"${BRZA.escape(r.title)}"</h4>
        <p class="test-quote">${BRZA.escape(r.text)}</p>
        <p class="muted" style="font-size:0.8rem; margin-top:8px;"><strong>${BRZA.escape(r.name)}</strong> · ${BRZA.escape(r.city)} (Sample Collector Review)</p>
      </article>
    `).join("");

  const related = catalog.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fallbackRelated = related.length >= 2 ? related : catalog.filter(p => p.id !== product.id).slice(0, 4);

  container.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a> <span>/</span>
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${BRZA.escape(product.category)}</a> <span>/</span>
      <span aria-current="page">${BRZA.escape(product.name)}</span>
    </nav>

    <div class="pdp-layout">
      <div class="pdp-gallery-col">
        <div class="pdp-main-img-wrap" id="pdp-zoom-stage" title="Hover or tap to zoom">
          ${product.badge ? `<span class="product-badge">${BRZA.escape(product.badge)}</span>` : ""}
          <img src="${images[0]}" alt="${BRZA.escape(product.name)}" id="pdp-main-img">
          <button type="button" class="pdp-zoom-btn" id="pdp-zoom-open" aria-label="Zoom product image">Zoom ↗</button>
        </div>
        ${images.length > 1 ? `
          <div class="pdp-thumbs" id="pdp-thumbs">
            ${images.map((img, idx) => `
              <button type="button" class="pdp-thumb${idx === 0 ? " active" : ""}" data-img="${img}" aria-label="View angle ${idx + 1}">
                <img src="${img}" alt="${BRZA.escape(product.name)} view ${idx + 1}">
              </button>
            `).join("")}
          </div>
        ` : ""}
      </div>

      <div class="pdp-info-col">
        <span class="eyebrow">${BRZA.escape(product.collection || product.category)}</span>
        <h1 class="pdp-title">${BRZA.escape(product.name)}</h1>

        <div class="pdp-meta-row">
          <div class="pdp-price-wrap">
            <span class="pdp-price">${BRZA.money(product.price)}</span>
            ${product.oldPrice ? `<span class="pdp-old-price">${BRZA.money(product.oldPrice)}</span>` : ""}
          </div>
          <span class="pdp-stock-pill ${product.inStock ? "in-stock" : "out-stock"}">
            ${product.inStock ? "In Stock · Ready for Dispatch" : "Currently Unavailable"}
          </span>
        </div>

        <p class="pdp-desc">${BRZA.escape(product.description)}</p>

        ${sizesHtml}

        <div class="pdp-purchase-row">
          <div class="qty-stepper" aria-label="Quantity selector">
            <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">−</button>
            <span id="pdp-qty-val">1</span>
            <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-gold pdp-add-btn" id="pdp-add-btn" ${!product.inStock ? "disabled" : ""}>
            Add to Bag
          </button>
          <button type="button" class="icon-btn pdp-wish-btn ${isFav ? "active" : ""}" data-wishlist-toggle="${product.id}" aria-label="Save to wishlist">
            ${isFav ? i.heartFilled : i.heart}
          </button>
        </div>

        <button type="button" class="btn btn-dark btn-full pdp-buy-now-btn" id="pdp-buy-now-btn" ${!product.inStock ? "disabled" : ""}>
          Buy Now · Proceed to Checkout
        </button>

        <div class="pdp-trust-strip">
          <span>${i.truck} Free delivery over ${BRZA.money(window.BRZA_CONFIG?.freeShippingThreshold || 5000)}</span>
          <span>${i.box} Signature BRZA gift box</span>
          <span>${i.whatsapp} Cash on Delivery & WhatsApp support</span>
        </div>

        <div class="pdp-accordions">
          <details open>
            <summary>Specifications & Finish</summary>
            <div class="accordion-body">
              <p><strong>Material / Finish:</strong> ${BRZA.escape(product.material)}</p>
              <ul>${detailsList}</ul>
            </div>
          </details>
          <details>
            <summary>Delivery Information (Pakistan)</summary>
            <div class="accordion-body">
              <p>Dispatched within 24–48 business hours. Standard delivery across Lahore, Karachi, Islamabad, and nationwide takes 2–5 working days. Complimentary delivery on orders over ${BRZA.money(window.BRZA_CONFIG?.freeShippingThreshold || 5000)} (otherwise ${BRZA.money(window.BRZA_CONFIG?.standardShippingRate || 250)}).</p>
              <p><a href="pages/shipping-policy.html" class="text-link-sm">Read full Shipping Policy ↗</a></p>
            </div>
          </details>
          <details>
            <summary>Returns & Exchange</summary>
            <div class="accordion-body">
              <p>Unused pieces in original unworn condition with intact BRZA packaging are eligible for exchange or return within 7 days of delivery. Contact our WhatsApp concierge with your order details to initiate.</p>
              <p><a href="pages/returns-exchange-policy.html" class="text-link-sm">Read Returns & Exchange Policy ↗</a></p>
            </div>
          </details>
          <details>
            <summary>Jewellery Care</summary>
            <div class="accordion-body">
              <p>Store each piece separately in its cushioned BRZA pouch or box. Avoid direct contact with perfume, lotions, hairspray, and water. Gently wipe with a soft, dry cloth after wear to preserve lustre.</p>
            </div>
          </details>
        </div>
      </div>
    </div>

    <section class="pdp-reviews-section">
      <div class="section-head-split">
        <div>
          <span class="eyebrow">COLLECTOR REFLECTIONS (SAMPLE REVIEWS)</span>
          <h2>Client <em>Impressions</em></h2>
        </div>
        <span class="muted">${product.rating} ★ (${product.reviewCount} ratings)</span>
      </div>
      <div class="pdp-reviews-grid">${sampleReviews}</div>
    </section>

    <section class="pdp-related-section">
      <div class="section-head-split">
        <div>
          <span class="eyebrow">COMPLETE THE EDIT</span>
          <h2>You May Also <em>Admire</em></h2>
        </div>
        <a href="shop.html?category=${encodeURIComponent(product.category)}" class="text-link">View All ${BRZA.escape(product.category)} ↗</a>
      </div>
      <div class="product-grid" id="pdp-related-grid">
        ${fallbackRelated.map(BRZA.renderProductCard).join("")}
      </div>
    </section>

    <!-- Image Zoom Lightbox -->
    <div class="modal-backdrop" id="pdp-zoom-modal" role="dialog" aria-modal="true" aria-label="Zoomed Product Image" hidden>
      <div class="zoom-dialog">
        <button type="button" class="modal-close-btn" id="pdp-zoom-close" aria-label="Close Zoom">${i.close}</button>
        <img src="${images[0]}" alt="${BRZA.escape(product.name)}" id="pdp-zoom-img">
      </div>
    </div>
  `;

  // Gallery thumbnails
  const mainImg = document.getElementById("pdp-main-img");
  const zoomImg = document.getElementById("pdp-zoom-img");
  container.querySelectorAll(".pdp-thumb").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".pdp-thumb").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      mainImg.src = btn.dataset.img;
      if (zoomImg) zoomImg.src = btn.dataset.img;
    });
  });

  // Desktop hover zoom
  const stage = document.getElementById("pdp-zoom-stage");
  if (stage && mainImg) {
    stage.addEventListener("mousemove", e => {
      if (window.innerWidth < 900) return;
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      mainImg.style.transformOrigin = `${x}% ${y}%`;
      mainImg.style.transform = "scale(1.85)";
    });
    stage.addEventListener("mouseleave", () => {
      mainImg.style.transform = "scale(1)";
    });
  }

  // Click-to-zoom lightbox
  const zoomModal = document.getElementById("pdp-zoom-modal");
  const openZoom = () => {
    if (!zoomModal) return;
    zoomImg.src = mainImg.src;
    zoomModal.hidden = false;
    document.body.classList.add("no-scroll");
  };
  const closeZoom = () => {
    if (!zoomModal) return;
    zoomModal.hidden = true;
    document.body.classList.remove("no-scroll");
  };
  document.getElementById("pdp-zoom-open")?.addEventListener("click", openZoom);
  mainImg?.addEventListener("click", openZoom);
  document.getElementById("pdp-zoom-close")?.addEventListener("click", closeZoom);
  zoomModal?.addEventListener("click", e => { if (e.target === zoomModal) closeZoom(); });

  // Size selection
  let selectedSize = product.sizes ? product.sizes[0] : null;
  container.querySelectorAll("#pdp-size-pills .size-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll("#pdp-size-pills .size-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedSize = btn.dataset.size;
    });
  });

  // Size guide trigger
  document.getElementById("pdp-size-guide-btn")?.addEventListener("click", () => {
    if (BRZA.openSizeGuide) BRZA.openSizeGuide();
  });

  // Quantity stepper
  let qty = 1;
  const qtyVal = document.getElementById("pdp-qty-val");
  document.getElementById("pdp-qty-dec")?.addEventListener("click", () => {
    if (qty > 1) { qty--; qtyVal.textContent = qty; }
  });
  document.getElementById("pdp-qty-inc")?.addEventListener("click", () => {
    qty++; qtyVal.textContent = qty;
  });

  // Add to Cart & Buy Now
  document.getElementById("pdp-add-btn")?.addEventListener("click", () => {
    BRZA.cart.add(product.id, qty, selectedSize, true);
  });
  document.getElementById("pdp-buy-now-btn")?.addEventListener("click", () => {
    BRZA.cart.add(product.id, qty, selectedSize, false);
    window.location.href = "checkout.html";
  });

  // Bind wishlist & related product cards
  const wishBtn = container.querySelector(".pdp-wish-btn");
  wishBtn?.addEventListener("click", () => BRZA.wishlist.toggle(product.id));
  const relatedGrid = document.getElementById("pdp-related-grid");
  if (relatedGrid) BRZA.bindCardEvents(relatedGrid);
};
