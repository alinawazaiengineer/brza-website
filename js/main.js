/*
  BRZA — Luxury Jewellery Storefront Main Controller
  Coordinates all 9 pages: Home, Shop, Product, Collections,
  About, Contact, Cart, Wishlist, Checkout.
*/

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "home";

  // Initialize universal header, footer, cart & wishlist badges
  BRZA.layout.init(page);

  // Dispatch page-specific controller
  switch (page) {
    case "home":
      initHomePage();
      break;
    case "shop":
      initShopPage();
      break;
    case "product":
      if (typeof window.initProductPage === "function") window.initProductPage();
      else initProductPage();
      break;
    case "collections":
      initCollectionsPage();
      break;
    case "about":
      initAboutPage();
      break;
    case "contact":
      initContactPage();
      break;
    case "cart":
      if (typeof window.initCartPage === "function") window.initCartPage();
      else initCartPage();
      break;
    case "wishlist":
      if (typeof window.initWishlistPage === "function") window.initWishlistPage();
      else initWishlistPage();
      break;
    case "checkout":
      if (typeof window.initCheckoutPage === "function") window.initCheckoutPage();
      else initCheckoutPage();
      break;
    case "account":
      initAccountPage();
      break;
  }
});

// =========================================================
// 1. HOME PAGE CONTROLLER
// =========================================================
function initHomePage() {
  // Render Bestselling Jewellery
  const bestsellersTarget = document.getElementById("bestselling-products");
  if (bestsellersTarget) {
    const bestsellers = PRODUCTS.filter(p => p.bestseller).slice(0, 4);
    bestsellersTarget.innerHTML = bestsellers.map(BRZA.renderProductCard).join("");
    BRZA.bindCardEvents(bestsellersTarget);
  }

  // Render New Arrivals
  const newArrivalsTarget = document.getElementById("new-arrivals-products");
  if (newArrivalsTarget) {
    const arrivals = PRODUCTS.filter(p => p.newArrival).slice(0, 4);
    newArrivalsTarget.innerHTML = arrivals.map(BRZA.renderProductCard).join("");
    BRZA.bindCardEvents(newArrivalsTarget);
  }

  // Render "Most Loved" Curated Grid (fallback if present)
  const featuredTarget = document.getElementById("featured-products");
  if (featuredTarget) {
    const featured = PRODUCTS.filter(p => p.featured).slice(0, 4);
    featuredTarget.innerHTML = featured.map(BRZA.renderProductCard).join("");
    BRZA.bindCardEvents(featuredTarget);
  }

  // Render Testimonials
  const reviewsTarget = document.getElementById("home-reviews-grid");
  if (reviewsTarget) {
    const storeReviews = typeof INITIAL_REVIEWS !== "undefined" ? INITIAL_REVIEWS.filter(r => r.rating === 5).slice(0, 10) : [];
    const renderReview = (r, duplicate = false) => `
      <article class="luxury-testimonial-card"${duplicate ? ' aria-hidden="true"' : ""}>
        <div class="test-stars">${"★".repeat(r.rating)}</div>
        <h4 class="test-title">"${BRZA.escape(r.title)}"</h4>
        <p class="test-quote">"${BRZA.escape(r.text)}"</p>
        <div class="test-author">
          <div class="author-avatar">${r.name.charAt(0)}</div>
          <div class="author-meta">
            <span class="author-name">${BRZA.escape(r.name)}</span>
            <span class="author-location">${BRZA.escape(r.city)} · Verified Collector</span>
            ${r.product ? `<span class="author-piece">Acquired: ${BRZA.escape(r.product)}</span>` : ""}
          </div>
        </div>
      </article>
    `;
    reviewsTarget.innerHTML = [
      ...storeReviews.map(review => renderReview(review)),
      ...storeReviews.map(review => renderReview(review, true))
    ].join("");
  }

  setupHomeReveals();
}

function setupHomeReveals() {
  if (!("IntersectionObserver" in window)) return;

  const revealItems = document.querySelectorAll(
    ".category-showcase-grid .cat-showcase-card, .home-featured-section .section-head-split, " +
    ".home-featured-section .luxury-product-card, .story-split-grid, .atelier-edit-inner, .reviews-marquee"
  );
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => {
    item.classList.add("home-reveal");
    observer.observe(item);
  });
}

// =========================================================
// 2. SHOP PAGE CONTROLLER
// =========================================================
function initShopPage() {
  const grid = document.getElementById("shop-products");
  const countLabel = document.getElementById("product-count");
  const categoryFilter = document.getElementById("category-filter");
  const priceFilter = document.getElementById("price-filter");
  const collectionFilter = document.getElementById("collection-filter");
  const sortFilter = document.getElementById("sort-products");

  // Read URL params (e.g. ?category=Rings or ?collection=Solitaire)
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");
  const initialCollection = params.get("collection");
  const initialFilter = params.get("filter");
  const saleOnly = params.get("sale") === "1";
  const searchInput = document.getElementById("shop-search-input");

  if (categoryFilter && initialCategory && [...categoryFilter.options].some(o => o.value === initialCategory)) {
    categoryFilter.value = initialCategory;
  }
  if (collectionFilter && initialCollection && [...collectionFilter.options].some(o => o.value === initialCollection)) {
    collectionFilter.value = initialCollection;
  }

  const render = () => {
    let list = [...PRODUCTS];
    if (saleOnly) list = list.filter(p => p.oldPrice);
    if (initialFilter === "new") list = list.filter(p => p.newArrival);
    if (initialFilter === "bestsellers") list = list.filter(p => p.bestseller);

    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    if (q) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.collection && p.collection.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)
      );
    }

    const cat = categoryFilter ? categoryFilter.value : "all";
    if (cat !== "all") {
      list = list.filter(p => p.category.toLowerCase() === cat.toLowerCase());
    }

    const coll = collectionFilter ? collectionFilter.value : "all";
    if (coll !== "all") {
      list = list.filter(p => p.collection && p.collection.toLowerCase().includes(coll.toLowerCase()));
    }

    const price = priceFilter ? priceFilter.value : "all";
    if (price === "under-3000") list = list.filter(p => p.price < 3000);
    else if (price === "3000-5000") list = list.filter(p => p.price >= 3000 && p.price <= 5000);
    else if (price === "over-5000") list = list.filter(p => p.price > 5000);

    const sort = sortFilter ? sortFilter.value : "featured";
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    else if (sort === "high") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

    if (countLabel) {
      countLabel.textContent = `${list.length} ${list.length === 1 ? "Exquisite Piece" : "Exquisite Pieces"}`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p class="eyebrow">NO PIECES FOUND</p>
          <h2>Refine Your <em>Selection</em></h2>
          <p>No jewellery pieces matched your specific criteria. Try resetting the filters.</p>
          <button class="btn btn-outline" id="reset-shop-filters" type="button">Reset All Filters</button>
        </div>
      `;
      document.getElementById("reset-shop-filters")?.addEventListener("click", () => {
        if (categoryFilter) categoryFilter.value = "all";
        if (priceFilter) priceFilter.value = "all";
        if (collectionFilter) collectionFilter.value = "all";
        if (sortFilter) sortFilter.value = "featured";
        render();
      });
      return;
    }

    grid.innerHTML = list.map(BRZA.renderProductCard).join("");
    BRZA.bindCardEvents(grid);
  };

  categoryFilter?.addEventListener("change", render);
  priceFilter?.addEventListener("change", render);
  collectionFilter?.addEventListener("change", render);
  sortFilter?.addEventListener("change", render);
  searchInput?.addEventListener("input", render);

  // Quick category tabs if present
  document.querySelectorAll("[data-filter-cat]").forEach(tab => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll("[data-filter-cat]").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      if (categoryFilter) {
        categoryFilter.value = tab.getAttribute("data-filter-cat");
        render();
      }
    });
  });

  render();
}

// =========================================================
// 3. PRODUCT DETAIL PAGE CONTROLLER
// =========================================================
function initLegacyProductPage() {
  const target = document.getElementById("product-detail");
  if (!target) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "1";
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  // Track in recently viewed (LocalStorage)
  try {
    let recent = JSON.parse(localStorage.getItem("brza_recent_v1")) || [];
    recent = recent.filter(id => id !== product.id);
    recent.unshift(product.id);
    localStorage.setItem("brza_recent_v1", JSON.stringify(recent.slice(0, 5)));
  } catch (e) {}

  const isFav = BRZA.wishlist.has(product.id);
  const reviews = typeof getReviewsForProduct === "function" ? getReviewsForProduct(product.id) : [];
  const gallery = product.gallery || [product.image];

  target.innerHTML = `
    <!-- Breadcrumb -->
    <nav class="breadcrumb container" aria-label="Breadcrumb">
      <a href="index.html">Home</a>
      <span class="sep">/</span>
      <a href="shop.html">Shop</a>
      <span class="sep">/</span>
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${product.category}</a>
      <span class="sep">/</span>
      <span class="current" aria-current="page">${product.name}</span>
    </nav>

    <div class="container product-detail-grid">
      <!-- Left: Interactive Gallery -->
      <div class="product-gallery-sticky">
        <div class="main-gallery-view">
          <img id="detail-main-img" src="${gallery[0]}" alt="${product.name} — Luxury Fine Jewellery">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        </div>
        ${gallery.length > 1 ? `
          <div class="gallery-thumbs">
            ${gallery.map((img, idx) => `
              <button class="thumb-btn ${idx === 0 ? "active" : ""}" data-thumb-src="${img}" type="button" aria-label="View photo ${idx + 1}">
                <img src="${img}" alt="Thumbnail ${idx + 1}">
              </button>
            `).join("")}
          </div>
        ` : ""}
      </div>

      <!-- Right: Product Purchase Info -->
      <div class="product-info-panel">
        <div class="product-header">
          <span class="eyebrow">${product.category} · ${product.collection || "FINE ATELIER"}</span>
          <h1 class="product-title">${product.name}</h1>
          
          <div class="detail-rating-row">
            <span class="stars">${"★".repeat(Math.floor(product.rating))}</span>
            <span class="rating-num">${product.rating}</span>
            <a href="#reviews-section" class="review-link">(${product.reviewCount} Verified Collector Reviews)</a>
          </div>

          <div class="detail-pricing-row">
            <span class="price-current">${BRZA.money(product.price)}</span>
            ${product.oldPrice ? `
              <span class="price-old">${BRZA.money(product.oldPrice)}</span>
              <span class="price-savings">Save ${BRZA.money(product.oldPrice - product.price)}</span>
            ` : ""}
          </div>
        </div>

        <p class="product-description">${product.description}</p>

        <!-- Ring Size Selection (If Applicable) -->
        ${product.sizes ? `
          <div class="ring-size-box">
            <div class="size-header">
              <label>Select Ring Size (US):</label>
              <button class="text-link text-xs" id="product-size-guide-trigger" type="button">Size Guide ↗</button>
            </div>
            <div class="size-pills" id="product-size-pills">
              ${product.sizes.map((s, idx) => `
                <button type="button" class="size-pill ${idx === 0 ? "active" : ""}" data-size="${s}">${s}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <!-- Quantity & Add To Bag -->
        <div class="purchase-controls">
          <div class="qty-control-wrap">
            <label>Quantity</label>
            <div class="qty-stepper">
              <button type="button" id="product-qty-minus" aria-label="Decrease quantity">−</button>
              <input type="number" id="product-qty-input" value="1" min="1" max="10" readonly aria-label="Selected quantity">
              <button type="button" id="product-qty-plus" aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div class="cta-actions">
            <button class="btn btn-gold btn-full btn-lg" id="detail-add-bag" type="button">
              Add to Shopping Bag
            </button>
            <div class="secondary-btn-row">
              <button class="btn btn-outline ${isFav ? "active" : ""}" id="detail-wishlist-toggle" type="button">
                ${isFav ? BRZA.icons.heartFilled : BRZA.icons.heart} <span id="detail-wishlist-label">${isFav ? "Saved to Wishlist" : "Save to Wishlist"}</span>
              </button>
              <button class="btn btn-dark" id="detail-wa-order" type="button">
                ${BRZA.icons.whatsapp} Order on WhatsApp
              </button>
            </div>
          </div>
        </div>

        <!-- Luxury Perks Box -->
        <div class="luxury-perks-box">
          <div class="perk-item">
            <span class="perk-icon">${BRZA.icons.truck}</span>
            <div>
              <strong>Complimentary Insured Delivery</strong>
              <p>Free across Pakistan on orders over Rs. 5,000 · Dispatched in 24–48 hours</p>
            </div>
          </div>
          <div class="perk-item">
            <span class="perk-icon">${BRZA.icons.box}</span>
            <div>
              <strong>Signature Heirloom Box</strong>
              <p>Every piece arrives in our embossed gold box with preservation velvet pouch</p>
            </div>
          </div>
          <div class="perk-item">
            <span class="perk-icon">${BRZA.icons.shield}</span>
            <div>
              <strong>Triple-Sealed 18k Vermeil</strong>
              <p>Tarnish-resistant certified protective finish suitable for daily wear</p>
            </div>
          </div>
        </div>

        <!-- Accordions: Specifications & Care -->
        <div class="detail-accordions">
          <details class="accordion-item" open>
            <summary class="accordion-title">
              <span>Atelier Specifications</span>
              <span class="acc-chevron">↓</span>
            </summary>
            <div class="accordion-content">
              <ul class="spec-list">
                ${product.details.map(d => `<li>${d}</li>`).join("")}
                <li>Material composition: ${product.material}</li>
                <li>Hallmark: Hand-inspected with certified BRZA Lotus stamp</li>
              </ul>
            </div>
          </details>

          <details class="accordion-item">
            <summary class="accordion-title">
              <span>Care & Longevity Guidelines</span>
              <span class="acc-chevron">↓</span>
            </summary>
            <div class="accordion-content">
              <p>To preserve the radiant gold luster, we recommend applying perfumes and lotions prior to wearing your jewellery. Store each piece in its micro-velvet BRZA pouch to protect against scratches. Clean gently with the enclosed microfibre polishing cloth.</p>
            </div>
          </details>

          <details class="accordion-item">
            <summary class="accordion-title">
              <span>Shipping, Cash on Delivery & Returns</span>
              <span class="acc-chevron">↓</span>
            </summary>
            <div class="accordion-content">
              <p>We deliver to over 250 cities across Pakistan including Lahore, Karachi, Islamabad, Faisalabad, and Rawalpindi. Cash on Delivery (COD) is available on all standard orders. We provide a 7-day exchange guarantee on unworn pieces with security seals intact.</p>
            </div>
          </details>
        </div>
      </div>
    </div>

    <!-- Verified Collector Reviews Section -->
    <section class="container reviews-section" id="reviews-section">
      <div class="section-head-split">
        <div>
          <p class="eyebrow">AUTHENTIC COLLECTOR PERSPECTIVES</p>
          <h2>What They <em>Say</em></h2>
        </div>
        <button class="btn btn-outline" id="open-review-modal" type="button">Write a Review</button>
      </div>

      <div class="reviews-split-grid">
        <div class="reviews-summary-card">
          <div class="big-rating-number">${product.rating}</div>
          <div class="stars big-stars">${"★".repeat(Math.floor(product.rating))}</div>
          <p class="summary-count">Based on ${reviews.length || product.reviewCount} verified collector evaluations</p>
          <div class="rating-distribution">
            <div class="dist-row"><span>5 Star</span><div class="bar-track"><div class="bar-fill" style="width:88%"></div></div><span>88%</span></div>
            <div class="dist-row"><span>4 Star</span><div class="bar-track"><div class="bar-fill" style="width:12%"></div></div><span>12%</span></div>
            <div class="dist-row"><span>3 Star</span><div class="bar-track"><div class="bar-fill" style="width:0%"></div></div><span>0%</span></div>
            <div class="dist-row"><span>2 Star</span><div class="bar-track"><div class="bar-fill" style="width:0%"></div></div><span>0%</span></div>
            <div class="dist-row"><span>1 Star</span><div class="bar-track"><div class="bar-fill" style="width:0%"></div></div><span>0%</span></div>
          </div>
        </div>

        <div class="reviews-list">
          ${reviews.length ? reviews.map(r => `
            <article class="review-card">
              <div class="review-head">
                <span class="stars">${"★".repeat(r.rating)}</span>
                <span class="review-date">${r.date}</span>
              </div>
              <h4 class="review-title">${BRZA.escape(r.title)}</h4>
              <p class="review-text">${BRZA.escape(r.text)}</p>
              <div class="review-author">
                <span class="reviewer-name">${BRZA.escape(r.name)}</span>
                <span class="reviewer-location">${BRZA.escape(r.city)} · Verified Buyer</span>
              </div>
            </article>
          `).join("") : `
            <p class="muted">No collector reviews for this specific piece yet. Be the first to share your experience!</p>
          `}
        </div>
      </div>
    </section>

    <!-- Write a Review Modal -->
    <div class="modal-backdrop" id="review-modal" role="dialog" aria-modal="true" aria-label="Write a Review" hidden>
      <div class="review-dialog">
        <button class="modal-close-btn" id="close-review-modal" aria-label="Close Modal">${BRZA.icons.close}</button>
        <p class="eyebrow">SHARE YOUR PERSPECTIVE</p>
        <h2>Review ${product.name}</h2>
        <form id="write-review-form" class="review-form">
          <div class="form-group">
            <label>Overall Rating</label>
            <select id="review-rating" required>
              <option value="5">★★★★★ — Exceptional</option>
              <option value="4">★★★★☆ — Very Good</option>
              <option value="3">★★★☆☆ — Average</option>
              <option value="2">★★☆☆☆ — Disappointing</option>
              <option value="1">★☆☆☆☆ — Poor</option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Your Name</label>
              <input type="text" id="review-name" required placeholder="e.g. Zainab K.">
            </div>
            <div class="form-group">
              <label>City (Pakistan)</label>
              <input type="text" id="review-city" required placeholder="e.g. Lahore">
            </div>
          </div>
          <div class="form-group">
            <label>Review Headline</label>
            <input type="text" id="review-title" required placeholder="e.g. Gorgeous craftsmanship and comfort">
          </div>
          <div class="form-group">
            <label>Your Detailed Thoughts</label>
            <textarea id="review-text" rows="4" required placeholder="Tell us about the weight, finish, packaging and how you style it..."></textarea>
          </div>
          <button type="submit" class="btn btn-gold btn-full">Submit Verified Review</button>
        </form>
      </div>
    </div>

    <!-- Complete The Look / Related Pieces -->
    <section class="container related-products-section">
      <div class="section-head">
        <div>
          <p class="eyebrow">CURATED COMPANIONS</p>
          <h2>Complete The <em>Look</em></h2>
        </div>
      </div>
      <div class="product-grid" id="related-grid"></div>
    </section>

    <!-- Mobile Sticky Purchase Bar -->
    <div class="mobile-sticky-bar">
      <div class="mobile-bar-info">
        <span class="mobile-bar-title">${product.name}</span>
        <span class="mobile-bar-price">${BRZA.money(product.price)}</span>
      </div>
      <button class="btn btn-gold btn-sm" id="mobile-bar-add" type="button">Add to Bag</button>
    </div>
  `;

  // Bind Gallery Thumbnails
  const mainImg = document.getElementById("detail-main-img");
  document.querySelectorAll(".thumb-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const src = btn.getAttribute("data-thumb-src");
      if (mainImg) mainImg.src = src;
    });
  });

  // Size Pills Selection
  let chosenSize = product.sizes ? product.sizes[0] : null;
  const sizePills = document.querySelectorAll("#product-size-pills .size-pill");
  sizePills.forEach(pill => {
    pill.addEventListener("click", () => {
      sizePills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      chosenSize = pill.getAttribute("data-size");
    });
  });

  // Size Guide Trigger
  document.getElementById("product-size-guide-trigger")?.addEventListener("click", () => {
    const sg = document.getElementById("sizeguide-modal");
    if (sg) sg.hidden = false;
  });

  // Quantity Stepper
  const qtyInput = document.getElementById("product-qty-input");
  document.getElementById("product-qty-minus")?.addEventListener("click", () => {
    if (qtyInput && Number(qtyInput.value) > 1) qtyInput.value = Number(qtyInput.value) - 1;
  });
  document.getElementById("product-qty-plus")?.addEventListener("click", () => {
    if (qtyInput && Number(qtyInput.value) < 10) qtyInput.value = Number(qtyInput.value) + 1;
  });

  // Add to Bag Handlers
  const handleAdd = () => {
    const qty = Number(qtyInput?.value) || 1;
    BRZA.cart.add(product.id, qty, chosenSize);
  };
  document.getElementById("detail-add-bag")?.addEventListener("click", handleAdd);
  document.getElementById("mobile-bar-add")?.addEventListener("click", handleAdd);

  // Wishlist Toggle
  const wishlistBtn = document.getElementById("detail-wishlist-toggle");
  const wishlistLabel = document.getElementById("detail-wishlist-label");
  wishlistBtn?.addEventListener("click", () => {
    const added = BRZA.wishlist.toggle(product.id);
    wishlistBtn.innerHTML = `${added ? BRZA.icons.heartFilled : BRZA.icons.heart} <span>${added ? "Saved to Wishlist" : "Save to Wishlist"}</span>`;
    wishlistBtn.classList.toggle("active", added);
  });

  // WhatsApp Order
  document.getElementById("detail-wa-order")?.addEventListener("click", () => {
    const qty = Number(qtyInput?.value) || 1;
    const sizeNote = chosenSize ? ` (Ring Size: US ${chosenSize})` : "";
    const msg = `Assalam-o-Alaikum BRZA! I would like to order:\n\n• ${product.name}${sizeNote} × ${qty} — ${BRZA.money(product.price * qty)}\n\nPlease confirm availability and Cash on Delivery / bank transfer options.`;
    window.open(BRZA.whatsappUrl(msg), "_blank", "noopener");
  });

  // Write a Review Modal
  const revModal = document.getElementById("review-modal");
  document.getElementById("open-review-modal")?.addEventListener("click", () => {
    if (revModal) {
      revModal.hidden = false;
      document.body.classList.add("no-scroll");
    }
  });
  document.getElementById("close-review-modal")?.addEventListener("click", () => {
    if (revModal) {
      revModal.hidden = true;
      document.body.classList.remove("no-scroll");
    }
  });

  document.getElementById("write-review-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newRev = {
      id: "cust-" + Date.now(),
      productId: product.id,
      name: document.getElementById("review-name").value.trim(),
      city: document.getElementById("review-city").value.trim(),
      rating: Number(document.getElementById("review-rating").value),
      date: new Date().toISOString().split("T")[0],
      title: document.getElementById("review-title").value.trim(),
      text: document.getElementById("review-text").value.trim(),
      verified: true
    };
    if (typeof saveCustomReview === "function") saveCustomReview(newRev);
    BRZA.toast("Thank you! Your verified collector review has been published.");
    if (revModal) revModal.hidden = true;
    document.body.classList.remove("no-scroll");
    setTimeout(() => initLegacyProductPage(), 400); // re-render
  });

  // Render Related Pieces
  const relGrid = document.getElementById("related-grid");
  if (relGrid) {
    const related = PRODUCTS.filter(p => p.id !== product.id && (p.category === product.category || p.featured)).slice(0, 4);
    relGrid.innerHTML = related.map(BRZA.renderProductCard).join("");
    BRZA.bindCardEvents(relGrid);
  }
}

// =========================================================
// 4. COLLECTIONS PAGE CONTROLLER
// =========================================================
function initCollectionsPage() {
  const grid = document.getElementById("collections-products-grid");
  if (!grid) return;

  const renderCurated = (collName) => {
    let list = PRODUCTS;
    if (collName && collName !== "all") {
      list = PRODUCTS.filter(p => p.collection && p.collection.toLowerCase().includes(collName.toLowerCase()));
    }
    grid.innerHTML = list.map(BRZA.renderProductCard).join("");
    BRZA.bindCardEvents(grid);
  };

  document.querySelectorAll("[data-collection-tab]").forEach(tab => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll("[data-collection-tab]").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const coll = tab.getAttribute("data-collection-tab");
      renderCurated(coll);
    });
  });

  renderCurated("all");
}

// =========================================================
// 5. ABOUT PAGE CONTROLLER
// =========================================================
function initAboutPage() {
  // Setup any timeline or interactive tabs if present
}

// =========================================================
// 6. CONTACT PAGE CONTROLLER
// =========================================================
function initContactPage() {
  const form = document.getElementById("contact-inquiry-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get("name") || "";
    const phone = fd.get("phone") || "";
    const city = fd.get("city") || "";
    const subject = fd.get("subject") || "General Concierge";
    const message = fd.get("message") || "";

    const waMsg = `Assalam-o-Alaikum BRZA Concierge,\n\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nSubject: ${subject}\n\nInquiry:\n${message}`;
    window.open(BRZA.whatsappUrl(waMsg), "_blank", "noopener");
    BRZA.toast("Opening WhatsApp Concierge with your inquiry details.");
    form.reset();
  });
}

// =========================================================
// 7. CART PAGE CONTROLLER
// =========================================================
function initCartPage() {
  const container = document.getElementById("cart-content");
  if (!container) return;

  const render = () => {
    const items = BRZA.cart.get();
    if (!items.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p class="eyebrow">YOUR SHOPPING BAG IS EMPTY</p>
          <h2>Awaits Your <em>Curated Edit</em></h2>
          <p>Discover our timeless rings, sculpted earrings, and fine chain necklaces.</p>
          <a class="btn btn-gold" href="shop.html">Explore Collection ↗</a>
        </div>
      `;
      return;
    }

    const subtotal = BRZA.cart.subtotal();
    const threshold = window.BRZA_CONFIG?.freeShippingThreshold || 5000;
    const freeShipping = subtotal >= threshold;
    const progressPct = Math.min(100, (subtotal / threshold) * 100);
    const remaining = Math.max(0, threshold - subtotal);

    // Active discount promo check
    let appliedDiscount = 0;
    let promoCodeName = localStorage.getItem("brza_promo_code") || "";
    if (promoCodeName && window.BRZA_CONFIG?.promoCodes && window.BRZA_CONFIG.promoCodes[promoCodeName]) {
      const p = window.BRZA_CONFIG.promoCodes[promoCodeName];
      if (p.type === "percent") appliedDiscount = Math.round(subtotal * (p.value / 100));
      else if (p.type === "flat") appliedDiscount = Math.min(subtotal, p.value);
    }

    const shippingRate = freeShipping ? 0 : (window.BRZA_CONFIG?.standardShippingRate || 250);
    const total = subtotal - appliedDiscount + shippingRate;

    container.innerHTML = `
      <div class="cart-layout">
        <!-- Left: Cart Items & Free Shipping Progress -->
        <div class="cart-main-col">
          <!-- Shipping progress bar -->
          <div class="free-shipping-card">
            <div class="shipping-msg">
              <span class="icon">${BRZA.icons.truck}</span>
              <span>
                ${freeShipping ? `
                  <strong>Complimentary Insured Shipping Unlocked!</strong> We deliver across all Pakistan cities free.
                ` : `
                  Add <strong>${BRZA.money(remaining)}</strong> more to unlock <strong>Complimentary Insured Delivery</strong>.
                `}
              </span>
            </div>
            <div class="progress-track">
              <div class="progress-bar-fill" style="width:${progressPct}%"></div>
            </div>
          </div>

          <!-- Items List -->
          <div class="cart-items-list">
            ${items.map(item => {
              const product = PRODUCTS.find(p => p.id === item.id);
              if (!product) return "";
              return `
                <article class="cart-item-row" data-cart-item="${item.id}" data-cart-size="${item.size || ""}">
                  <a href="product.html?id=${product.id}" class="cart-item-thumb">
                    <img src="${product.image}" alt="${product.name}">
                  </a>
                  <div class="cart-item-meta">
                    <span class="item-cat">${product.category}</span>
                    <h3 class="item-name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
                    ${item.size ? `<span class="item-size-badge">Ring Size: US ${item.size}</span>` : ""}
                    <div class="item-unit-price">${BRZA.money(product.price)}</div>
                    
                    <div class="cart-item-actions">
                      <div class="qty-stepper qty-stepper-sm">
                        <button type="button" class="cart-qty-btn" data-action="minus" data-id="${product.id}" data-size="${item.size || ""}">−</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button type="button" class="cart-qty-btn" data-action="plus" data-id="${product.id}" data-size="${item.size || ""}">+</button>
                      </div>
                      <button type="button" class="remove-link" data-action="remove" data-id="${product.id}" data-size="${item.size || ""}">Remove</button>
                    </div>
                  </div>
                  <div class="cart-item-line-total">
                    ${BRZA.money(product.price * item.quantity)}
                  </div>
                </article>
              `;
            }).join("")}
          </div>

          <!-- Gift Note & Packaging Options -->
          <div class="cart-extras-box">
            <label class="custom-checkbox-wrap">
              <input type="checkbox" id="gift-packaging-checkbox">
              <span class="checkmark"></span>
              <span class="label-text">Complimentary Gift Packaging & Satin Ribbon (Ideal for special occasions)</span>
            </label>
          </div>
        </div>

        <!-- Right: Sticky Order Summary Card -->
        <aside class="cart-summary-col">
          <div class="summary-card">
            <h2 class="summary-title">Order Summary</h2>
            
            <div class="summary-rows">
              <div class="sum-row">
                <span>Subtotal (${BRZA.cart.count()} items)</span>
                <span>${BRZA.money(subtotal)}</span>
              </div>
              <div class="sum-row">
                <span>Insured Shipping</span>
                <span class="${freeShipping ? "free-tag" : ""}">${freeShipping ? "FREE" : BRZA.money(shippingRate)}</span>
              </div>
              ${appliedDiscount > 0 ? `
                <div class="sum-row discount-row">
                  <span>Promo (${promoCodeName})</span>
                  <span>−${BRZA.money(appliedDiscount)}</span>
                </div>
              ` : ""}
              <div class="summary-divider"></div>
              <div class="sum-row total-row">
                <span>Estimated Total</span>
                <span class="total-amount">${BRZA.money(total)}</span>
              </div>
              <p class="summary-vat-note">Inclusive of all duties, taxes, and luxury presentation packaging.</p>
            </div>

            <!-- Promo Code Input -->
            <div class="promo-box">
              <div class="promo-input-row">
                <input type="text" id="promo-code-input" placeholder="Promo code (e.g. BRZA10)" value="${promoCodeName}">
                <button type="button" class="btn btn-outline btn-sm" id="apply-promo-btn">Apply</button>
              </div>
              ${promoCodeName ? `
                <span class="promo-success-note">Voucher '${promoCodeName}' applied successfully! <button type="button" id="remove-promo-btn" class="text-link text-xs">Remove</button></span>
              ` : ""}
            </div>

            <div class="summary-actions">
              <a href="checkout.html" class="btn btn-gold btn-full btn-lg">Proceed to Checkout ↗</a>
              <a href="shop.html" class="text-link continue-shopping">Continue Shopping</a>
            </div>

            <div class="summary-trust-badges">
              <span>✦ Cash on Delivery Available</span>
              <span>✦ 7-Day Exchange Guarantee</span>
            </div>
          </div>
        </aside>
      </div>
    `;

    // Quantity & Remove Event Listeners
    container.querySelectorAll(".cart-qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const size = btn.getAttribute("data-size") || null;
        const action = btn.getAttribute("data-action");
        const item = BRZA.cart.get().find(i => i.id === id && i.size === size);
        if (!item) return;

        if (action === "plus") {
          BRZA.cart.update(id, item.quantity + 1, size);
        } else if (action === "minus") {
          BRZA.cart.update(id, item.quantity - 1, size);
        }
        render();
      });
    });

    container.querySelectorAll("[data-action='remove']").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const size = btn.getAttribute("data-size") || null;
        BRZA.cart.remove(id, size);
        render();
      });
    });

    // Promo Code Handler
    document.getElementById("apply-promo-btn")?.addEventListener("click", () => {
      const val = document.getElementById("promo-code-input")?.value.trim().toUpperCase();
      if (!val) return;
      if (window.BRZA_CONFIG?.promoCodes && window.BRZA_CONFIG.promoCodes[val]) {
        localStorage.setItem("brza_promo_code", val);
        BRZA.toast(`Promo code "${val}" applied!`);
        render();
      } else {
        BRZA.toast("Invalid voucher code. Try 'BRZA10' for 10% off.");
      }
    });

    document.getElementById("remove-promo-btn")?.addEventListener("click", () => {
      localStorage.removeItem("brza_promo_code");
      BRZA.toast("Promo code removed");
      render();
    });
  };

  render();
}

// =========================================================
// 8. WISHLIST PAGE CONTROLLER
// =========================================================
function initWishlistPage() {
  const container = document.getElementById("wishlist-content");
  if (!container) return;

  const render = () => {
    const ids = BRZA.wishlist.get();
    const saved = PRODUCTS.filter(p => ids.includes(p.id));

    if (!saved.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p class="eyebrow">NO SAVED PIECES YET</p>
          <h2>Your Curated Wishlist is <em>Waiting</em></h2>
          <p>Tap the heart icon on any piece while exploring to preserve it here for later.</p>
          <a class="btn btn-gold" href="shop.html">Explore Collection ↗</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="wishlist-header-row">
        <p class="wishlist-count-label">${saved.length} ${saved.length === 1 ? "Saved Piece" : "Saved Pieces"}</p>
        <div class="wishlist-top-actions">
          <button class="btn btn-outline btn-sm" id="move-all-bag-btn" type="button">Move All to Bag</button>
          <button class="btn btn-outline btn-sm" id="share-wishlist-btn" type="button">Share Wishlist</button>
        </div>
      </div>
      <div class="product-grid" id="wishlist-grid">
        ${saved.map(BRZA.renderProductCard).join("")}
      </div>
    `;

    BRZA.bindCardEvents(container);

    // Listen to wishlist updates to auto-refresh view
    window.addEventListener("brza:wishlist-updated", () => render(), { once: true });

    document.getElementById("move-all-bag-btn")?.addEventListener("click", () => {
      saved.forEach(p => BRZA.cart.add(p.id, 1, p.sizes ? p.sizes[0] : null));
      BRZA.toast("All saved pieces moved to your shopping bag", { label: "View Bag ↗", href: "cart.html" });
    });

    document.getElementById("share-wishlist-btn")?.addEventListener("click", () => {
      const shareUrl = window.location.href;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl);
        BRZA.toast("Wishlist link copied to clipboard");
      } else {
        const msg = `Check out my curated fine jewellery wishlist on BRZA: ${shareUrl}`;
        window.open(BRZA.whatsappUrl(msg), "_blank", "noopener");
      }
    });
  };

  render();
}

// =========================================================
// 9. CHECKOUT PAGE CONTROLLER
// =========================================================
function initCheckoutPage() {
  const container = document.getElementById("checkout-content");
  if (!container) return;

  const items = BRZA.cart.get();
  if (!items.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">NO ITEMS IN BAG</p>
        <h2>Your Bag is <em>Empty</em></h2>
        <p>Please select your jewellery before continuing to checkout.</p>
        <a class="btn btn-gold" href="shop.html">Explore Collection ↗</a>
      </div>
    `;
    return;
  }

  const subtotal = BRZA.cart.subtotal();
  const threshold = window.BRZA_CONFIG?.freeShippingThreshold || 5000;
  const freeShipping = subtotal >= threshold;
  const shippingRate = freeShipping ? 0 : (window.BRZA_CONFIG?.standardShippingRate || 250);

  // Promo discount check
  let appliedDiscount = 0;
  let promoCodeName = localStorage.getItem("brza_promo_code") || "";
  if (promoCodeName && window.BRZA_CONFIG?.promoCodes && window.BRZA_CONFIG.promoCodes[promoCodeName]) {
    const p = window.BRZA_CONFIG.promoCodes[promoCodeName];
    if (p.type === "percent") appliedDiscount = Math.round(subtotal * (p.value / 100));
    else if (p.type === "flat") appliedDiscount = Math.min(subtotal, p.value);
  }

  const total = subtotal - appliedDiscount + shippingRate;
  const cities = window.BRZA_CONFIG?.pakistanCities || ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad"];

  container.innerHTML = `
    <div class="checkout-layout">
      <!-- Left: Delivery & Payment Details Form -->
      <div class="checkout-form-col">
        <div id="checkout-form-wrap">
          <form id="luxury-checkout-form" class="luxury-form">
            <div class="form-section">
              <h2 class="form-sec-title">01 / Contact Information</h2>
              <div class="form-row">
                <div class="form-group">
                  <label for="cust-name">Full Name *</label>
                  <input type="text" id="cust-name" name="name" required placeholder="e.g. Mahnoor Tariq" autocomplete="name">
                </div>
                <div class="form-group">
                  <label for="cust-phone">WhatsApp Number (For Order Confirmation) *</label>
                  <input type="tel" id="cust-phone" name="phone" required placeholder="03XX XXXXXXX" autocomplete="tel">
                </div>
              </div>
              <div class="form-group">
                <label for="cust-email">Email Address (Optional for Invoice)</label>
                <input type="email" id="cust-email" name="email" placeholder="mahnoor@example.com" autocomplete="email">
              </div>
            </div>

            <div class="form-section">
              <h2 class="form-sec-title">02 / Delivery Address (Pakistan)</h2>
              <div class="form-row">
                <div class="form-group">
                  <label for="cust-city">City *</label>
                  <select id="cust-city" name="city" required>
                    <option value="" disabled selected>Select your city</option>
                    ${cities.map(c => `<option value="${c}">${c}</option>`).join("")}
                    <option value="Other">Other City in Pakistan</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="cust-area">Area / Sector / Colony *</label>
                  <input type="text" id="cust-area" name="area" required placeholder="e.g. DHA Phase 5 / Gulberg">
                </div>
              </div>
              <div class="form-group">
                <label for="cust-street">Complete Street Address (House / Apt #, Street) *</label>
                <textarea id="cust-street" name="street" rows="2" required placeholder="House #, Street #, Landmark"></textarea>
              </div>
              <div class="form-group">
                <label for="cust-notes">Delivery Instructions (Optional)</label>
                <input type="text" id="cust-notes" name="notes" placeholder="e.g. Call upon arrival, leave with concierge">
              </div>
            </div>

            <div class="form-section">
              <h2 class="form-sec-title">03 / Payment Preference</h2>
              <div class="payment-options-grid">
                <label class="payment-card-option selected">
                  <input type="radio" name="payment_method" value="Cash on Delivery (COD)" checked>
                  <div class="pay-card-body">
                    <strong>Cash on Delivery (COD)</strong>
                    <p>Pay cash when your parcel is delivered to your doorstep across Pakistan.</p>
                  </div>
                </label>
                <label class="payment-card-option">
                  <input type="radio" name="payment_method" value="Direct Bank Transfer">
                  <div class="pay-card-body">
                    <strong>Direct Bank Transfer</strong>
                    <p>Account details (Meezan / HBL / Alfalah) shared via WhatsApp after confirmation.</p>
                  </div>
                </label>
                <label class="payment-card-option">
                  <input type="radio" name="payment_method" value="JazzCash / Easypaisa">
                  <div class="pay-card-body">
                    <strong>JazzCash / Easypaisa</strong>
                    <p>Instant mobile wallet transfer confirmation with BRZA Concierge.</p>
                  </div>
                </label>
              </div>
            </div>

            <div class="checkout-submit-wrap">
              <button type="submit" class="btn btn-gold btn-full btn-xl" id="confirm-order-btn">
                Confirm Order via WhatsApp ↗
              </button>
              <p class="checkout-guarantee">
                🔒 Your details are encrypted. By clicking confirm, your order receipt opens directly in WhatsApp for personal confirmation by the BRZA team.
              </p>
            </div>
          </form>
        </div>

        <!-- Order Success State (Hidden initially) -->
        <div id="order-success-panel" class="order-success-panel" hidden>
          <div class="success-icon-badge">${BRZA.icons.check}</div>
          <span class="eyebrow">ORDER REQUEST INITIATED</span>
          <h2>Thank You for Choosing <em>BRZA</em></h2>
          <p class="success-lead">Your order reference is <strong id="success-ref-num">BRZA-2026-XXXX</strong>.</p>
          <p>We have pre-filled your order details into WhatsApp. Please make sure to press <strong>Send</strong> in the WhatsApp window to finalize your dispatch slot.</p>
          <div class="success-actions">
            <a class="btn btn-gold" id="reopen-wa-btn" href="#" target="_blank">Reopen WhatsApp Confirmation</a>
            <a class="btn btn-outline" href="shop.html">Continue Shopping</a>
          </div>
        </div>
      </div>

      <!-- Right: Sticky Order Breakdown Summary -->
      <aside class="checkout-summary-col">
        <div class="summary-card">
          <h3 class="summary-title">Order Items (${BRZA.cart.count()})</h3>
          
          <div class="checkout-items-preview">
            ${items.map(item => {
              const product = PRODUCTS.find(p => p.id === item.id);
              if (!product) return "";
              return `
                <div class="checkout-item-line">
                  <img src="${product.image}" alt="${product.name}" class="checkout-thumb">
                  <div class="checkout-meta">
                    <strong>${product.name}</strong>
                    ${item.size ? `<span class="size-tag">Size: US ${item.size}</span>` : ""}
                    <span class="qty-tag">Qty: ${item.quantity}</span>
                  </div>
                  <span class="line-price">${BRZA.money(product.price * item.quantity)}</span>
                </div>
              `;
            }).join("")}
          </div>

          <div class="summary-divider"></div>

          <div class="summary-rows">
            <div class="sum-row">
              <span>Subtotal</span>
              <span>${BRZA.money(subtotal)}</span>
            </div>
            <div class="sum-row">
              <span>Insured Shipping</span>
              <span>${freeShipping ? "FREE" : BRZA.money(shippingRate)}</span>
            </div>
            ${appliedDiscount > 0 ? `
              <div class="sum-row discount-row">
                <span>Voucher Discount</span>
                <span>−${BRZA.money(appliedDiscount)}</span>
              </div>
            ` : ""}
            <div class="summary-divider"></div>
            <div class="sum-row total-row">
              <span>Total Payable</span>
              <span class="total-amount">${BRZA.money(total)}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  `;

  // Payment radio selection styling
  const radios = container.querySelectorAll("input[name='payment_method']");
  radios.forEach(radio => {
    radio.addEventListener("change", () => {
      container.querySelectorAll(".payment-card-option").forEach(card => card.classList.remove("selected"));
      radio.closest(".payment-card-option")?.classList.add("selected");
    });
  });

  // Handle Order Submit
  const form = document.getElementById("luxury-checkout-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get("name")?.trim();
    const phone = fd.get("phone")?.trim();
    const email = fd.get("email")?.trim() || "Not provided";
    const city = fd.get("city");
    const area = fd.get("area")?.trim();
    const street = fd.get("street")?.trim();
    const notes = fd.get("notes")?.trim() || "None";
    const payment = fd.get("payment_method");

    const orderRef = "BRZA-" + Math.floor(100000 + Math.random() * 900000);

    // Format WhatsApp message
    const itemLines = items.map(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      const sizeStr = item.size ? ` [Size: US ${item.size}]` : "";
      return `• ${p.name}${sizeStr} × ${item.quantity} — ${BRZA.money(p.price * item.quantity)}`;
    }).join("\n");

    const waMessage = `Assalam-o-Alaikum BRZA! I would like to confirm my order:\n\n*ORDER REFERENCE: ${orderRef}*\n\n*ITEMS:*\n${itemLines}\n\n*SUBTOTAL:* ${BRZA.money(subtotal)}\n*SHIPPING:* ${freeShipping ? "FREE (Insured)" : BRZA.money(shippingRate)}\n${appliedDiscount > 0 ? `*DISCOUNT:* -${BRZA.money(appliedDiscount)} (${promoCodeName})\n` : ""}*TOTAL PAYABLE:* ${BRZA.money(total)}\n\n*CUSTOMER DETAILS:*\n• Name: ${name}\n• Phone: ${phone}\n• Email: ${email}\n• Delivery Address: ${street}, ${area}, ${city}\n${notes !== "None" ? `• Delivery Notes: ${notes}\n` : ""}• Payment Method: ${payment}\n\nPlease confirm availability and dispatch schedule. Thank you!`;

    const waUrl = BRZA.whatsappUrl(waMessage);

    // Open WhatsApp
    window.open(waUrl, "_blank", "noopener");

    // Display confirmation screen
    document.getElementById("checkout-form-wrap").hidden = true;
    const successPanel = document.getElementById("order-success-panel");
    if (successPanel) {
      document.getElementById("success-ref-num").textContent = orderRef;
      document.getElementById("reopen-wa-btn").href = waUrl;
      successPanel.hidden = false;
      successPanel.scrollIntoView({ behavior: "smooth" });
    }

    // Clear cart
    BRZA.cart.clear();
    localStorage.removeItem("brza_promo_code");
  });
}

// =========================================================
// 10. ACCOUNT PAGE CONTROLLER
// =========================================================
function initAccountPage() {
  const container = document.getElementById("account-content");
  if (!container) return;

  const wishlistIds = BRZA.wishlist.get();
  const savedPieces = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  container.innerHTML = `
    <div class="account-grid">
      <div class="account-card">
        <h3 class="acc-card-title">Welcome to BRZA Concierge</h3>
        <p class="muted">Enjoy seamless access to your saved wishlists, bespoke ring sizing consultations, and private collection previews.</p>
        <div class="acc-meta-rows">
          <div class="meta-row"><span>Account Status:</span><strong>VIP Guest Collector</strong></div>
          <div class="meta-row"><span>Country:</span><strong>Pakistan (PKR)</strong></div>
          <div class="meta-row"><span>Saved Pieces:</span><strong>${savedPieces.length}</strong></div>
        </div>
        <div class="acc-actions">
          <a class="btn btn-gold btn-sm" href="shop.html">Browse Collections</a>
          <a class="btn btn-outline btn-sm" href="#" data-whatsapp-concierge>Message Concierge</a>
        </div>
      </div>

      <div class="account-wishlist-sec">
        <h3 class="acc-card-title">Your Saved Wishlist (${savedPieces.length})</h3>
        ${savedPieces.length ? `
          <div class="product-grid">
            ${savedPieces.map(BRZA.renderProductCard).join("")}
          </div>
        ` : `
          <div class="empty-state">
            <p>You haven't saved any pieces yet.</p>
            <a class="text-link" href="shop.html">Start exploring ↗</a>
          </div>
        `}
      </div>
    </div>
  `;

  BRZA.bindCardEvents(container);
}
