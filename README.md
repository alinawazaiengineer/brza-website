# BRZA Jewellery — Luxury E-Commerce Storefront (Brza.Pk)

A responsive, mobile-first HTML5, CSS3, and Vanilla JavaScript ecommerce website for **BRZA Jewellery (Brza.Pk)**—designed for the Pakistani market with PKR (`Rs.`) pricing, persistent `localStorage` Shopping Bag & Wishlist, slide-over Cart Drawer, interactive Product Zoom, and WhatsApp Order Confirmation.

No build tools, Node.js, or frameworks required. Simply open `index.html` in any modern browser or deploy to GitHub Pages, Netlify, or any static host.

---

## Project Structure

```text
brza/
  index.html          # Homepage (Hero, Collections, Bestsellers, New Arrivals, Story, Craftsmanship, Why BRZA, Reviews, Newsletter)
  shop.html           # Full catalogue with category, collection, price filters, sorting, search, Quick View, Wishlist & Add to Bag
  product.html        # Product Detail Page (multi-angle gallery, hover/lightbox zoom, size selector, Add to Bag, Buy Now, accordions)
  collections.html    # Curated collections (Rings, Necklaces, Earrings, Bracelets, New Arrivals, Bestsellers)
  about.html          # Brand story, philosophy, craftsmanship & quality commitment
  contact.html        # Contact form, WhatsApp concierge & quick FAQs
  cart.html           # Full Shopping Bag view with quantity controls & delivery threshold
  wishlist.html       # Saved pieces (LocalStorage)
  checkout.html       # Pakistan-focused Checkout with promo codes & WhatsApp Order Confirmation
  account.html        # Client profile & saved preferences
  404.html            # Custom 404 page
  pages/
    faqs.html
    shipping-policy.html
    tracking-information.html
    returns-exchange-policy.html
    privacy-policy.html
    terms-conditions.html
  css/
    style.css         # Brand palette (#E8D9C6, #F4EFE7, #B88A50, #29231F, #FFFCF8), Cormorant Garamond + Manrope, 375px mobile-first styles
  js/
    config.js         # Single source of truth (WhatsApp number, email, shipping rates, promo codes, Pakistan cities)
    products.js       # Editable product catalogue
    cart.js           # Cart store, slide-over drawer & cart.html controller
    wishlist.js       # Wishlist store & wishlist.html controller
    product.js        # PDP gallery, zoom, size selection, Buy Now & related items
    checkout.js       # Checkout validation, promo codes & WhatsApp order formatting
    components.js     # Shared header, mobile drawer, search modal, quick view, size guide & footer
    reviews.js        # Sample collector reviews
    scrollytelling.js # Hero canvas animation
    main.js           # Page router, homepage, shop filters & contact controllers
  images/
    hero/
    products/
      rings/
      necklaces/
      earrings/
      bracelets/
    collections/
    lifestyle/
```

---

## Quick Configuration Before Launch

1. **WhatsApp Business Number (`js/config.js`):**
   Update `whatsappNumber` (digits only with country code, e.g., `"923001234567"`) and `businessEmail` (`"concierge@brza.pk"`).
2. **Product Catalogue (`js/products.js`):**
   Edit prices, titles, descriptions, sizes, or add new items directly in the `PRODUCTS` array.
3. **Checkout & Integrations:**
   - Checkout formats an itemized WhatsApp order message (Customer Name, Contact, City, Address, Items, Variations, Quantities, Subtotal, Delivery, Grand Total).
   - Online payment gateways, automated live order tracking, and backend inventory sync are **not** connected on this static storefront; `checkout.js` is structured cleanly for future payment gateway integration.
   - Customer reviews on the homepage and product pages are sample/curated reflections until connected to a live review system.

---

## Preview Locally

- Double-click `index.html`, or serve locally:
  ```bash
  npx serve .
  # or
  python -m http.server 8000
  ```

## Deployment

- **GitHub Pages:** Push the `brza/` contents to a GitHub repository and enable **Settings → Pages → Deploy from branch (`main` / root)**.
- **Netlify:** Drag and drop the `brza/` folder into Netlify Drop, or connect your GitHub repository with no build command and publish directory `.`.
