/*
  BRZA — Luxury Jewellery Storefront Configuration
  Contemporary luxury, timeless elegance, exceptional craftsmanship.
  Edit your WhatsApp number, email, shipping thresholds, and promo codes here.
*/
window.BRZA_CONFIG = {
  brandName: "BRZA",
  domain: "brza.pk",
  tagline: "Elegance, Crafted to Last.",
  whatsappNumber: "923001234567", // Replace with your official BRZA WhatsApp Business number (digits only, country code first)
  businessEmail: "concierge@brza.pk",
  instagramUrl: "https://instagram.com/brza.pk",
  facebookUrl: "https://facebook.com/brza.pk",
  currency: "PKR",
  currencySymbol: "Rs. ",
  freeShippingThreshold: 5000,
  standardShippingRate: 250,
  promoCodes: {
    "BRZA10": { type: "percent", value: 10, label: "10% Off Your First Order" },
    "ELEGANCE": { type: "percent", value: 15, label: "15% Off VIP Celebration" },
    "GOLD500": { type: "flat", value: 500, label: "Rs. 500 Off Special" }
  },
  pakistanCities: [
    "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad",
    "Multan", "Peshawar", "Sialkot", "Gujranwala", "Quetta",
    "Hyderabad", "Bahawalpur", "Sargodha", "Abbottabad", "Sukkur", "Wah Cantt"
  ],
  previewMode: false
};
