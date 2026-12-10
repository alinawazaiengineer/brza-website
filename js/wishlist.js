/*
  BRZA — Wishlist Store & Wishlist Page Controller
  Persists saved piece IDs in localStorage under 'brza_wishlist_v2'.
*/
window.BRZA = window.BRZA || {};

(function () {
  const WISHLIST_KEY = "brza_wishlist_v2";
  const base = () => document.body?.dataset?.base || "";

  BRZA.wishlist = {
    get() {
      try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; }
      catch (e) { return []; }
    },
    save(ids) {
      try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids)); }
      catch (e) { console.error("Could not save wishlist", e); }
      this.updateBadges();
      window.dispatchEvent(new CustomEvent("brza:wishlist-updated", { detail: { ids } }));
    },
    has(productId) {
      return this.get().includes(String(productId));
    },
    toggle(productId) {
      const list = this.get();
      const id = String(productId);
      const index = list.indexOf(id);
      let added = false;
      if (index > -1) {
        list.splice(index, 1);
        BRZA.toast("Removed from saved pieces");
      } else {
        list.push(id);
        added = true;
        BRZA.toast("Saved to wishlist", { label: "View Wishlist ↗", href: `${base()}wishlist.html` });
      }
      this.save(list);
      return added;
    },
    count() {
      return this.get().length;
    },
    updateBadges() {
      const count = this.count();
      document.querySelectorAll(".wishlist-count").forEach(node => {
        node.textContent = count;
        node.setAttribute("data-count", count);
        node.style.display = count > 0 ? "inline-flex" : "none";
      });
      document.querySelectorAll("[data-wishlist-toggle]").forEach(btn => {
        const id = btn.getAttribute("data-wishlist-toggle");
        const isFav = this.has(id);
        if (BRZA.icons) btn.innerHTML = isFav ? BRZA.icons.heartFilled : BRZA.icons.heart;
        btn.classList.toggle("active", isFav);
        btn.setAttribute("aria-label", isFav ? "Remove from wishlist" : "Add to wishlist");
      });
    }
  };

  window.initWishlistPage = function () {
    const container = document.getElementById("wishlist-content");
    if (!container) return;

    const render = () => {
      const ids = BRZA.wishlist.get();
      const savedProducts = (typeof PRODUCTS !== "undefined" ? PRODUCTS : []).filter(p => ids.includes(p.id));

      if (savedProducts.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <h2>Your wishlist is empty</h2>
            <p class="muted" style="margin:12px 0 24px;">Tap the heart icon on any piece to save it here for later.</p>
            <a class="btn btn-gold" href="shop.html">Explore Jewellery ↗</a>
          </div>
        `;
        return;
      }

      container.innerHTML = `<div class="product-grid" id="wishlist-grid">${savedProducts.map(BRZA.renderProductCard).join("")}</div>`;
      BRZA.bindCardEvents(container);
    };

    render();
    window.addEventListener("brza:wishlist-updated", render);
  };
})();
