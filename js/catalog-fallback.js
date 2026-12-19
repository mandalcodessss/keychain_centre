// =========================================================================
// DEFAULT CATALOG (Used until CATALOG_SHEET_CSV_URL is pasted in js/config.js)
// Every row uses the exact same columns as data/the-keychaincentre-master.xlsx
// =========================================================================
window.DEFAULT_CATALOG = [
  // TAB: Keychains -> Resin Keychains (First)
  { tab: "Keychains", section: "Resin Keychains", sku: "RSN-001", name: "Resin Photo Keychain (Single)", price: 149, mrp: 199, badge: "SINGLE", status: "IN STOCK", image: "images/resin-photo.png", desc: "Custom glossy resin photo keychain. Apni photo WhatsApp pe bhejo aur banwao.", isHamper: false },
  { tab: "Keychains", section: "Resin Keychains", sku: "RSN-COMBO-300", name: "Buy 2 Get 1 Free — Resin Combo", price: 300, mrp: 447, badge: "BUY 2 GET 1", status: "IN STOCK", image: "images/resin-combo.png", desc: "3 custom resin photo keychains sirf ₹300 mein! Best for friends & couples.", isHamper: false },

  // TAB: Keychains -> Character Keychains (Below Resin)
  { tab: "Keychains", section: "Character Keychains", sku: "CHR-001", name: "Anime Hero Mini Keychain", price: 149, mrp: 199, badge: "NEW", status: "IN STOCK", image: "images/chr-anime.jpg", desc: "Glossy acrylic anime character keychain.", isHamper: false },
  { tab: "Keychains", section: "Character Keychains", sku: "CHR-002", name: "Chibi Cat Keychain", price: 129, mrp: 179, badge: "CUTE", status: "LOW STOCK", image: "images/chr-cat.jpg", desc: "Only 2 pieces left in stock.", isHamper: false },
  { tab: "Keychains", section: "Character Keychains", sku: "CHR-003", name: "Marvel Shield Keychain", price: 179, mrp: 229, badge: "LIMITED", status: "SOLD OUT", image: "images/chr-shield.jpg", desc: "Restocking soon.", isHamper: false },
  { tab: "Keychains", section: "Character Keychains", sku: "CHR-004", name: "Mini Sneaker Keychain", price: 99, mrp: 149, badge: "TRENDING", status: "IN STOCK", image: "images/sneaker-pink.jpg", desc: "Assorted colours — pink, red-black, yellow-black.", isHamper: false },
  { tab: "Keychains", section: "Character Keychains", sku: "CHR-005", name: "Rainbow Pop-It Keychain", price: 79, mrp: 119, badge: "CUTE", status: "IN STOCK", image: "images/popit-butterfly.jpg", desc: "Butterfly, unicorn, frog & hexagon shapes.", isHamper: false },

  // TAB: Offers -> Christmas Special
  { tab: "Offers", section: "Christmas Special", sku: "HMP-HER", name: "Christmas Hamper — For Her", price: 499, mrp: 699, badge: "BEST SELLER", status: "IN STOCK", image: "images/hamper-her.png", desc: "Black & gold gift box with central KC/resin keychain + chunky gold hoops, pearl studs, heart necklace & crystal bracelet.", isHamper: true },
  { tab: "Offers", section: "Christmas Special", sku: "HMP-HIM", name: "Christmas Hamper — For Him", price: 499, mrp: 699, badge: "LIMITED", status: "IN STOCK", image: "images/hamper-him.png", desc: "Black & gold gift box with hero resin/character keychain + 2 rings, curb chain & braided bracelet.", isHamper: true },
  { tab: "Offers", section: "Christmas Special", sku: "HMP-MINI", name: "Christmas Mini Gift Box", price: 299, mrp: 399, badge: "UNDER ₹300", status: "IN STOCK", image: "images/hamper-her.png", desc: "1 hero keychain + 2 curated light accessories. Secret Santa perfect!", isHamper: true },
  { tab: "Offers", section: "Christmas Special", sku: "HMP-SIG", name: "Signature Custom Hamper", price: 799, mrp: 999, badge: "PREMIUM", status: "IN STOCK", image: "images/hamper-him.png", desc: "1 hero resin/character keychain + 4 full premium accessories in a magnetic box.", isHamper: true },

  // TAB: Offers -> Accessories Preview (Price 0 = browse only, also appears in Customise It picker!)
  { tab: "Offers", section: "Accessories Preview", sku: "ACC-EAR", name: "Earrings Collection", price: 0, mrp: 0, badge: "CUSTOMISE", status: "IN STOCK", image: "images/earrings.png", desc: "Hoops, pearl studs & butterfly earrings available inside hampers.", isHamper: false },
  { tab: "Offers", section: "Accessories Preview", sku: "ACC-NCK", name: "Necklaces & Pendants", price: 0, mrp: 0, badge: "CUSTOMISE", status: "IN STOCK", image: "images/necklaces.png", desc: "Pearl heart, black pendant, cherry & floral chains for hampers.", isHamper: false },
  { tab: "Offers", section: "Accessories Preview", sku: "ACC-BRC", name: "Crystal Beaded Bracelets", price: 0, mrp: 0, badge: "CUSTOMISE", status: "IN STOCK", image: "images/bracelets.png", desc: "Multi-colour crystal bracelets for hampers.", isHamper: false },
  { tab: "Offers", section: "Accessories Preview", sku: "ACC-MEN", name: "Men's Rings & Chains", price: 0, mrp: 0, badge: "CUSTOMISE", status: "IN STOCK", image: "images/mens-rings-chains.png", desc: "Statement rings, curb chains & braided bracelets for hampers.", isHamper: false }
];
