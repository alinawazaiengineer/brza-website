/*
  BRZA Product Catalogue
  Editable catalogue using real BRZA product photography.
  Add, edit, or reorder pieces here without touching any HTML page.
*/
const PRODUCTS = [
  {
    id: "1",
    name: "Zoya Amber Marquise Ring",
    category: "Rings",
    collection: "Modern Everyday",
    price: 3450,
    oldPrice: 4200,
    badge: "Bestseller",
    image: "images/products/rings/ring-amber-1.jpg",
    gallery: [
      "images/products/rings/ring-amber-1.jpg",
      "images/products/rings/ring-amber-2.jpg"
    ],
    description: "A warm champagne-gold band crowned with a delicate marquise-inspired stone setting. Designed for effortless everyday elegance and graceful stacking.",
    details: [
      "Warm gold-toned polished finish",
      "Faceted central stone with subtle side accents",
      "Slim, comfortable everyday band profile",
      "Delivered in a signature BRZA keepsake box"
    ],
    material: "Gold-Toned Finish & Faceted Stone",
    sizes: ["5", "6", "7", "8", "9"],
    rating: 4.9,
    reviewCount: 38,
    featured: true,
    bestseller: true,
    newArrival: false,
    inStock: true
  },
  {
    id: "2",
    name: "Noor Floral Halo Ring",
    category: "Rings",
    collection: "Bridal & Occasion",
    price: 4250,
    oldPrice: 4950,
    badge: "New",
    image: "images/products/rings/ring-floral-1.jpg",
    gallery: [
      "images/products/rings/ring-floral-1.jpg",
      "images/products/rings/ring-floral-2.jpg"
    ],
    description: "A luminous floral halo ring framed by petal-like stones that catch evening light from every angle. Ideal for engagements, festive evenings, and gifting.",
    details: [
      "Floral-inspired halo silhouette",
      "High-clarity faceted centre and petal stones",
      "Smooth interior band for comfortable wear",
      "Presented in a cushioned BRZA gift box"
    ],
    material: "Silver-Toned Finish & Crystal Halo",
    sizes: ["5", "6", "7", "8", "9"],
    rating: 5.0,
    reviewCount: 24,
    featured: true,
    bestseller: false,
    newArrival: true,
    inStock: true
  },
  {
    id: "3",
    name: "Sana Pavé Cluster Ring",
    category: "Rings",
    collection: "Solitaire & Diamonds",
    price: 4850,
    oldPrice: 5600,
    badge: "Bestseller",
    image: "images/products/rings/ring-cluster-1.jpg",
    gallery: [
      "images/products/rings/ring-cluster-1.jpg",
      "images/products/rings/ring-cluster-2.jpg"
    ],
    description: "An intricately arranged cluster of brilliant-cut stones set over a sculpted band for refined radiance without excessive bulk.",
    details: [
      "Multi-stone floral cluster centerpiece",
      "Pavé-accented shoulders for added brilliance",
      "Balanced low-profile setting",
      "Includes BRZA care & polishing cloth"
    ],
    material: "Champagne-Toned Finish & Pavé Stones",
    sizes: ["5", "6", "7", "8", "9"],
    rating: 4.9,
    reviewCount: 31,
    featured: false,
    bestseller: true,
    newArrival: false,
    inStock: true
  },
  {
    id: "4",
    name: "Gulab Rose Wrap Ring",
    category: "Rings",
    collection: "Bridal & Occasion",
    price: 3950,
    oldPrice: null,
    badge: "New",
    image: "images/products/rings/ring-rose-wrap-1.jpg",
    gallery: [
      "images/products/rings/ring-rose-wrap-1.jpg",
      "images/products/rings/ring-rose-wrap-2.jpg"
    ],
    description: "A sculptural open-wrap ring pairing a soft blush-pink cushion stone with delicate crystal leaf motifs.",
    details: [
      "Blush cushion-cut centre stone",
      "Sculpted botanical leaf wrap detail",
      "Adjustable open-band comfort",
      "Signature BRZA presentation box included"
    ],
    material: "Silver-Toned Finish & Rose Stone",
    sizes: ["Adjustable", "6", "7", "8"],
    rating: 4.8,
    reviewCount: 19,
    featured: false,
    bestseller: false,
    newArrival: true,
    inStock: true
  },
  {
    id: "5",
    name: "Meher Champagne Pendant Set",
    category: "Necklaces",
    collection: "Modern Everyday",
    price: 4600,
    oldPrice: 5400,
    badge: "Bestseller",
    image: "images/products/necklaces/necklace-champagne-1.jpg",
    gallery: [
      "images/products/necklaces/necklace-champagne-1.jpg",
      "images/products/necklaces/necklace-champagne-model.jpg"
    ],
    description: "A coordinated square-halo pendant necklace and matching stud earrings in a warm champagne tone—crafted to elevate both workwear and evening attire.",
    details: [
      "Includes pendant necklace and matching stud pair",
      "Warm champagne-gold chain with secure clasp",
      "Cushion-framed luminous crystal accents",
      "Lightweight, comfortable all-day wear"
    ],
    material: "Gold-Toned Finish & Crystal Halo",
    sizes: null,
    rating: 5.0,
    reviewCount: 42,
    featured: true,
    bestseller: true,
    newArrival: false,
    inStock: true
  },
  {
    id: "6",
    name: "Ayla Lariat Drop Necklace",
    category: "Necklaces",
    collection: "Modern Everyday",
    price: 3650,
    oldPrice: 4300,
    badge: "New",
    image: "images/products/necklaces/necklace-lariat-1.jpg",
    gallery: [
      "images/products/necklaces/necklace-lariat-1.jpg",
      "images/products/necklaces/necklace-lariat-model.jpg",
      "images/products/necklaces/necklace-lariat-3.jpg"
    ],
    description: "A graceful Y-silhouette lariat chain finished with a single luminous drop stone that elongates the neckline with understated poise.",
    details: [
      "Minimalist Y-drop lariat silhouette",
      "Adjustable rear clasp for custom neckline drop",
      "Smooth polished gold-toned chain",
      "Ideal for layering or solo statement wear"
    ],
    material: "Gold-Toned Finish & Drop Crystal",
    sizes: null,
    rating: 4.9,
    reviewCount: 27,
    featured: false,
    bestseller: false,
    newArrival: true,
    inStock: true
  },
  {
    id: "7",
    name: "Rani Crimson Halo Set",
    category: "Necklaces",
    collection: "Bridal & Occasion",
    price: 5200,
    oldPrice: 6100,
    badge: "Atelier",
    image: "images/products/necklaces/necklace-ruby-1.jpg",
    gallery: [
      "images/products/necklaces/necklace-ruby-1.jpg",
      "images/products/necklaces/necklace-ruby-2.jpg"
    ],
    description: "Rich crimson centre stones framed by a sparkling halo—a complete pendant and earring set inspired by South Asian festive heritage.",
    details: [
      "Complete 3-piece pendant and stud earring set",
      "Deep crimson faceted stones with halo border",
      "Fine gold-toned chain with extender",
      "Arrives in a velvet-lined BRZA box"
    ],
    material: "Gold-Toned Finish & Crimson Stones",
    sizes: null,
    rating: 4.9,
    reviewCount: 22,
    featured: false,
    bestseller: true,
    newArrival: false,
    inStock: true
  },
  {
    id: "8",
    name: "Hira Minimalist Pendant Set",
    category: "Necklaces",
    collection: "Solitaire & Diamonds",
    price: 3850,
    oldPrice: null,
    badge: "Classic",
    image: "images/products/necklaces/necklace-solitaire-set.jpg",
    gallery: [
      "images/products/necklaces/necklace-solitaire-set.jpg"
    ],
    description: "Clean pear-drop brilliance paired with matching solitaire studs. A timeless trio designed for effortless daily refinement.",
    details: [
      "Includes fine chain pendant and matching studs",
      "Delicate pear-drop crystal silhouette",
      "Lightweight everyday comfort",
      "Gift-ready BRZA packaging"
    ],
    material: "Silver-Toned Finish & Faceted Stones",
    sizes: null,
    rating: 4.8,
    reviewCount: 18,
    featured: false,
    bestseller: false,
    newArrival: false,
    inStock: true
  },
  {
    id: "9",
    name: "Zamarud Emerald Drop Earrings",
    category: "Earrings",
    collection: "Bridal & Occasion",
    price: 2950,
    oldPrice: 3500,
    badge: "Bestseller",
    image: "images/products/earrings/earring-emerald-1.jpg",
    gallery: [
      "images/products/earrings/earring-emerald-1.jpg",
      "images/products/earrings/earring-emerald-2.jpg"
    ],
    description: "Deep emerald-green teardrop stones suspended below sculptural gold-toned studs—crafted to frame the face with rich, regal contrast.",
    details: [
      "Rich emerald-toned teardrop centre",
      "Geometric gold-toned stud top",
      "Secure push-back post closure",
      "Balanced weight for evening comfort"
    ],
    material: "Gold-Toned Finish & Emerald-Hue Stones",
    sizes: null,
    rating: 4.9,
    reviewCount: 47,
    featured: true,
    bestseller: true,
    newArrival: false,
    inStock: true
  },
  {
    id: "10",
    name: "Gulabi Pearl Jhumka Hoops",
    category: "Earrings",
    collection: "The Heritage Atelier",
    price: 3200,
    oldPrice: null,
    badge: "New",
    image: "images/products/earrings/earring-jhumka-pink-1.jpg",
    gallery: [
      "images/products/earrings/earring-jhumka-pink-1.jpg",
      "images/products/earrings/earring-jhumka-pink-2.jpg",
      "images/products/earrings/earring-jhumka-pink-model.jpg"
    ],
    description: "Hand-embellished blush jhumka drops suspended within delicate pearl-trimmed hoops—a playful, contemporary nod to heritage craftsmanship.",
    details: [
      "Blush meenakari-inspired bell jhumkas",
      "Pearl-accented hoop frame and fringe",
      "Lightweight construction for festive wear",
      "Delivered in protective BRZA pouch & box"
    ],
    material: "Artisanal Enamel & Pearl Accents",
    sizes: null,
    rating: 4.8,
    reviewCount: 21,
    featured: false,
    bestseller: false,
    newArrival: true,
    inStock: true
  },
  {
    id: "11",
    name: "Shahi Crimson Jhumka Drops",
    category: "Earrings",
    collection: "The Heritage Atelier",
    price: 3400,
    oldPrice: 3900,
    badge: "Atelier",
    image: "images/products/earrings/earring-jhumka-red-1.jpg",
    gallery: [
      "images/products/earrings/earring-jhumka-red-1.jpg",
      "images/products/earrings/earring-jhumka-red-2.jpg"
    ],
    description: "Bold crimson dome jhumkas paired with faceted dark crystal studs and beaded drops for weddings, dholkis, and celebratory evenings.",
    details: [
      "Vibrant crimson dome with beaded fringe",
      "Faceted crystal stud tops",
      "Comfortable post backing",
      "Signature BRZA keepsake box"
    ],
    material: "Artisanal Finish & Faceted Crystals",
    sizes: null,
    rating: 4.9,
    reviewCount: 16,
    featured: false,
    bestseller: false,
    newArrival: false,
    inStock: true
  },
  {
    id: "12",
    name: "Malka Crystal Crown Pin & Stud",
    category: "Earrings",
    collection: "Bridal & Occasion",
    price: 2750,
    oldPrice: null,
    badge: "New",
    image: "images/products/earrings/earring-crown-1.jpg",
    gallery: [
      "images/products/earrings/earring-crown-1.jpg",
      "images/products/earrings/earring-crown-2.jpg",
      "images/products/earrings/earring-crown-detail.jpg"
    ],
    description: "A regal crown-shaped statement piece encrusted with micro-faceted crystals for refined sparkle on scarves, lapels, or occasion styling.",
    details: [
      "Intricate pavé crystal crown motif",
      "Polished silver-toned backing",
      "Secure pin clasp",
      "Presented in BRZA gift packaging"
    ],
    material: "Silver-Toned Finish & Pavé Crystals",
    sizes: null,
    rating: 4.8,
    reviewCount: 14,
    featured: false,
    bestseller: false,
    newArrival: true,
    inStock: true
  },
  {
    id: "13",
    name: "Moti Pearl Jhumka Bangle Set",
    category: "Bracelets",
    collection: "Bridal & Occasion",
    price: 5800,
    oldPrice: 6800,
    badge: "Bestseller",
    image: "images/products/bracelets/bracelet-pearl-1.jpg",
    gallery: [
      "images/products/bracelets/bracelet-pearl-1.jpg",
      "images/products/bracelets/bracelet-pearl-box.jpg",
      "images/products/bracelets/bracelet-pearl-model-1.jpg",
      "images/products/bracelets/bracelet-pearl-model-2.jpg"
    ],
    description: "Lustrous hand-strung pearl bangles accented with delicate crystal spacers and cascading pearl jhumkas—a showstopping bridal heirloom.",
    details: [
      "Multi-bangle coordinated bridal set",
      "Hand-strung ivory pearl clusters",
      "Suspended pearl jhumka charms",
      "Arrives in a velvet presentation box"
    ],
    material: "Pearl Clusters & Crystal Spacers",
    sizes: ["2.4", "2.6", "2.8"],
    rating: 5.0,
    reviewCount: 53,
    featured: true,
    bestseller: true,
    newArrival: false,
    inStock: true
  },
  {
    id: "14",
    name: "Noor Roman Mother-of-Pearl Bangle",
    category: "Bracelets",
    collection: "Modern Everyday",
    price: 4150,
    oldPrice: 4800,
    badge: "New",
    image: "images/products/bracelets/bracelet-roman-1.jpg",
    gallery: [
      "images/products/bracelets/bracelet-roman-1.jpg",
      "images/products/bracelets/bracelet-roman-model.jpg",
      "images/products/bracelets/bracelet-roman-detail.jpg"
    ],
    description: "A sleek hinged gold-toned bangle inlaid with luminous oval mother-of-pearl-inspired medallions and subtle Roman-numeral detailing.",
    details: [
      "Hinged oval bangle with hidden clasp",
      "Luminous ivory-toned oval inlays",
      "Polished gold-toned band",
      "Stacks effortlessly with watches and cuffs"
    ],
    material: "Gold-Toned Finish & Ivory Inlay",
    sizes: ["Standard (16-18cm)"],
    rating: 4.9,
    reviewCount: 29,
    featured: false,
    bestseller: false,
    newArrival: true,
    inStock: true
  },
  {
    id: "15",
    name: "Zoya Heritage Gold Bangle Stack",
    category: "Bracelets",
    collection: "The Heritage Atelier",
    price: 6400,
    oldPrice: 7500,
    badge: "Atelier",
    image: "images/products/bracelets/bracelet-heritage-1.jpg",
    gallery: [
      "images/products/bracelets/bracelet-heritage-1.jpg",
      "images/products/bracelets/bracelet-heritage-model.jpg",
      "images/products/bracelets/bracelet-heritage-detail.jpg"
    ],
    description: "An opulent multi-piece gold-toned bangle stack finished with intricate filigree textures and delicate ghungroo-inspired drops.",
    details: [
      "Curated multi-bangle heritage stack",
      "Textured filigree & beaded edge work",
      "Subtle gold-toned bell drops",
      "Packaged in a cushioned keepsake box"
    ],
    material: "Gold-Toned Artisanal Filigree",
    sizes: ["2.4", "2.6", "2.8"],
    rating: 4.9,
    reviewCount: 34,
    featured: false,
    bestseller: true,
    newArrival: false,
    inStock: true
  },
  {
    id: "16",
    name: "Titli Crystal Chain Bracelet",
    category: "Bracelets",
    collection: "Modern Everyday",
    price: 2650,
    oldPrice: null,
    badge: "New",
    image: "images/products/bracelets/bracelet-butterfly-1.jpg",
    gallery: [
      "images/products/bracelets/bracelet-butterfly-1.jpg",
      "images/products/bracelets/bracelet-butterfly-2.jpg"
    ],
    description: "A featherlight gold-toned slider bracelet adorned with delicate butterfly charms and twinkling crystal accents.",
    details: [
      "Adjustable slider clasp fits any wrist",
      "Delicate butterfly & crystal motifs",
      "Ideal for everyday layering or gifting",
      "Includes BRZA gift pouch"
    ],
    material: "Gold-Toned Finish & Crystals",
    sizes: ["Adjustable"],
    rating: 4.8,
    reviewCount: 20,
    featured: false,
    bestseller: false,
    newArrival: true,
    inStock: true
  }
];
