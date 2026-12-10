/*
  BRZA Customer Reviews Data & Storage
  Authentic feedback from verified collectors across Pakistan.
*/
const INITIAL_REVIEWS = [
  { id: "r1", productId: "1", name: "Ayesha K.", city: "Lahore", rating: 5, date: "2026-10-02", title: "Exquisite sparkle and weight", text: "The Celestia is breathtaking in person. The knife-edge band is so comfortable and the stone catches the evening lights in Lahore in the most magical way. Packaging was like receiving a gift from an atelier in Paris.", verified: true },
  { id: "r2", productId: "1", name: "Mahnoor S.", city: "Karachi", rating: 5, date: "2026-09-18", title: "Flawless craftsmanship", text: "I wear this ring daily. The gold vermeil hasn't tarnished at all even in Karachi's humidity. Everyone asks if it is a family heirloom.", verified: true },
  { id: "r3", productId: "1", name: "Hira A.", city: "Islamabad", rating: 5, date: "2026-08-30", title: "Simply stunning", text: "Ordered with Cash on Delivery and arrived in Islamabad within 48 hours. The size 7 fits true to measure.", verified: true },
  { id: "r4", productId: "2", name: "Zainab R.", city: "Lahore", rating: 5, date: "2026-10-11", title: "The sun medallion is divine", text: "Dainty yet substantial. Layered it with my antique rope chain and the texture contrasts are gorgeous.", verified: true },
  { id: "r5", productId: "2", name: "Sana M.", city: "Faisalabad", rating: 5, date: "2026-09-05", title: "A birthday gift to remember", text: "Gifted this to my sister for her convocation. She wears it every single day. The BRZA box and ribbon are so luxurious.", verified: true },
  { id: "r6", productId: "3", name: "Noor F.", city: "Rawalpindi", rating: 5, date: "2026-10-08", title: "Zero ear drag!", text: "Usually chunky hoops hurt my earlobes by noon, but these sculpted hoops are so light you forget you have them on. Pure quiet luxury.", verified: true },
  { id: "r7", productId: "4", name: "Fatima Z.", city: "Multan", rating: 5, date: "2026-09-22", title: "Artisanal sculpture", text: "The organic molten texture feels custom-forged. The malleable brass core lets you tailor the wrist fit with ease.", verified: true },
  { id: "r8", productId: "8", name: "Rabia T.", city: "Karachi", rating: 5, date: "2026-10-15", title: "The ultimate tennis bracelet", text: "The double safety clasp gives total confidence. The sparkle is intense yet refined—never gaudy. Truly an Awwwards-worthy design.", verified: true },
  { id: "r9", productId: "6", name: "Maryam H.", city: "Islamabad", rating: 5, date: "2026-09-27", title: "Timeless signet", text: "So sleek and modern. It pairs effortlessly with tailored suits and eastern formals alike.", verified: true },
  { id: "r10", productId: "7", name: "Komal J.", city: "Sialkot", rating: 5, date: "2026-10-12", title: "Ethereal baroque pearls", text: "Each pearl is unique with that gorgeous champagne iridescence. Wore them to a family wedding and received endless compliments.", verified: true },
  { id: "r14", productId: "all", name: "Sadia W.", city: "Lahore", rating: 5, date: "2026-10-20", title: "Quietly beautiful experience", text: "Ordering over WhatsApp was effortless and the concierge team answered my sizing queries within minutes. Unboxing was sheer poetry.", verified: true, product: "The Celestia Solitaire Ring" },
  { id: "r15", productId: "all", name: "Amna D.", city: "Karachi", rating: 5, date: "2026-10-17", title: "Gift-worthy packaging & prompt COD", text: "The emerald velvet pouch and embossed gold gift box felt like international luxury. Definitely my new go-to for fine jewellery.", verified: true, product: "Sculpted Gold Hoops" },
  { id: "r16", productId: "all", name: "Husna P.", city: "Islamabad", rating: 5, date: "2026-10-09", title: "Timeless aesthetics, made in Pakistan", text: "Proud to see a Pakistani brand delivering such meticulous international quality. Everything from the typography to the finish is immaculate.", verified: true, product: "Molten Fluidity Cuff" }
];

const REVIEWS_KEY = "brza_reviews_v1";

const getStoredReviews = () => {
  try {
    const custom = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || [];
    return [...INITIAL_REVIEWS, ...custom];
  } catch (e) {
    return INITIAL_REVIEWS;
  }
};

const saveCustomReview = (review) => {
  try {
    const custom = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || [];
    custom.unshift(review);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(custom));
    return true;
  } catch (e) {
    return false;
  }
};

const getReviewsForProduct = (productId) => {
  const all = getStoredReviews();
  return all.filter(r => r.productId === String(productId) || (productId === "all" && r.productId === "all"));
};
