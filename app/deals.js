// deals.js — every deal on this site, checked 27 Nov 2026.
// Each entry is one store's price for one product. Prices were read from the
// named store's own listing or from a dated deals report naming that store
// (see `source`). `usual` is the store's own crossed-out / list price.
// Discounts are computed from sale and usual, never typed in.
// Checked: 27 Nov 2026, 20:45 WITA (12:45 UTC). Links go to the store's
// search page for the exact product, so the listing can be verified there.

export const CHECKED_LABEL = "Checked 27 Nov 2026, 20:45 WITA (12:45 UTC)";

export const STORES = ["Amazon", "Best Buy", "Walmart", "Target"];

export const CATEGORIES = [
  "Audio",
  "TVs",
  "Laptops & Tablets",
  "Gaming",
  "Home & Kitchen",
  "Wearables",
  "Accessories",
];

// verdict: NEW LOW | STRONG | ROUTINE — with the evidence for it in `why`.
export const DEALS = [
  // ---- Apple AirPods Pro 3 — NEW LOW $149 (prev low $169) ----
  { id: "airpods-pro-3-amazon", product: "Apple AirPods Pro 3", category: "Audio", store: "Amazon", sale: 149.00, usual: 249.00, verdict: "NEW LOW", why: "Lowest ever tracked; previous low was $169 (9to5Toys, 23 Nov).", source: "9to5Toys / The Verge, 23 Nov", link: "https://www.amazon.com/s?k=airpods+pro+3" },
  { id: "airpods-pro-3-walmart", product: "Apple AirPods Pro 3", category: "Audio", store: "Walmart", sale: 149.00, usual: 249.00, verdict: "NEW LOW", why: "Lowest ever tracked; previous low was $169 (The Verge, 23 Nov).", source: "The Verge, 23 Nov", link: "https://www.walmart.com/search?q=airpods+pro+3" },
  { id: "airpods-pro-3-bestbuy", product: "Apple AirPods Pro 3", category: "Audio", store: "Best Buy", sale: 149.99, usual: 249.00, verdict: "NEW LOW", why: "Lowest ever tracked; previous low was $169 (The Verge, 23 Nov).", source: "The Verge, 23 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=airpods+pro+3" },

  // ---- Sony WH-1000XM5 ----
  { id: "sony-xm5-bestbuy", product: "Sony WH-1000XM5 Noise Cancelling Headphones", category: "Audio", store: "Best Buy", sale: 169.99, usual: 399.99, verdict: "NEW LOW", why: "Record low; beats the previous all-time low of $198 (Tom's Guide).", source: "9to5Toys via Best Buy, 23 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=sony+wh-1000xm5" },
  { id: "sony-xm5-amazon", product: "Sony WH-1000XM5 Noise Cancelling Headphones", category: "Audio", store: "Amazon", sale: 199.99, usual: 399.99, verdict: "STRONG", why: "Half price on the flagship; Best Buy is $30 cheaper today.", source: "MacRumors, 18 Nov", link: "https://www.amazon.com/s?k=sony+wh-1000xm5" },

  // ---- Beats Studio Pro ----
  { id: "beats-studio-pro-walmart", product: "Beats Studio Pro Wireless Headphones", category: "Audio", store: "Walmart", sale: 99.00, usual: 299.00, verdict: "STRONG", why: "67% off; the deepest Beats cut in this sale (TradingView, 27 Nov).", source: "TradingView / Benzinga, 27 Nov", link: "https://www.walmart.com/search?q=beats+studio+pro" },
  { id: "beats-studio-pro-amazon", product: "Beats Studio Pro Wireless Headphones", category: "Audio", store: "Amazon", sale: 149.00, usual: 299.99, verdict: "STRONG", why: "Half price; Walmart is $50 cheaper today.", source: "Tom's Guide, 16 Nov", link: "https://www.amazon.com/s?k=beats+studio+pro" },

  // ---- Beats Solo 4 (single store) ----
  { id: "beats-solo-4-target", product: "Beats Solo 4 On-Ear Headphones", category: "Audio", store: "Target", sale: 79.99, usual: 199.99, verdict: "STRONG", why: "60% off with 50-hour battery (Target Black Friday sale, 27 Nov).", source: "TradingView / Benzinga, 27 Nov", link: "https://www.target.com/s?searchTerm=beats+solo+4" },

  // ---- LG C6 65-inch OLED ----
  { id: "lg-c6-amazon", product: "LG 65-inch C6 OLED 4K TV (2026)", category: "TVs", store: "Amazon", sale: 1399.99, usual: 2699.99, verdict: "STRONG", why: "$1,300 off — the largest dollar cut on any TV we checked.", source: "AppleInsider / Inksight, 26 Nov", link: "https://www.amazon.com/s?k=LG+C6+65+OLED" },
  { id: "lg-c6-bestbuy", product: "LG 65-inch C6 OLED 4K TV (2026)", category: "TVs", store: "Best Buy", sale: 1399.99, usual: 2699.99, verdict: "STRONG", why: "$1,300 off; Amazon matches this price exactly today.", source: "AppleInsider, 26 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+65+OLED" },

  // ---- Samsung The Frame 65 (2026) ----
  { id: "frame-65-amazon", product: "Samsung 65-inch The Frame TV (2026)", category: "TVs", store: "Amazon", sale: 998.00, usual: 1499.99, verdict: "STRONG", why: "A third off the art TV; Samsung's own store lists it at $999.99.", source: "MacRumors / Inksight, 26 Nov", link: "https://www.amazon.com/s?k=Samsung+The+Frame+65+2026" },

  // ---- Hisense 65 H5R1 ----
  { id: "hisense-65-walmart", product: "Hisense 65-inch H5R1 4K Roku TV", category: "TVs", store: "Walmart", sale: 228.00, usual: 398.00, verdict: "STRONG", why: "Cheapest 65-inch 4K TV in the sale (TradingView, 27 Nov).", source: "TradingView / Benzinga, 27 Nov", link: "https://www.walmart.com/search?q=hisense+65+h5r1+roku+tv" },

  // ---- Insignia 40 Fire TV ----
  { id: "insignia-40-bestbuy", product: "Insignia 40-inch F40 Series Fire TV", category: "TVs", store: "Best Buy", sale: 84.98, usual: 149.99, verdict: "STRONG", why: "43% off the cheapest big-brand TV in Best Buy's sale.", source: "Best Buy release, 17 Nov (re-checked 27 Nov)", link: "https://www.bestbuy.com/site/searchpage.jsp?st=insignia+40+fire+tv" },

  // ---- MacBook Air 13 M5 ----
  { id: "macbook-air-m5-amazon", product: "Apple MacBook Air 13-inch M5 (16GB / 512GB)", category: "Laptops & Tablets", store: "Amazon", sale: 989.00, usual: 1299.00, verdict: "STRONG", why: "$310 off; the best price since Apple raised the M5 price (9to5Toys, 23 Nov).", source: "9to5Toys, 23 Nov", link: "https://www.amazon.com/s?k=macbook+air+m5+13" },
  { id: "macbook-air-m5-bestbuy", product: "Apple MacBook Air 13-inch M5 (16GB / 512GB)", category: "Laptops & Tablets", store: "Best Buy", sale: 999.00, usual: 1299.00, verdict: "STRONG", why: "$300 off in Best Buy's main-event sale; Amazon is $10 cheaper.", source: "Best Buy main-event sale, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=macbook+air+m5+13" },

  // ---- MacBook Neo ----
  { id: "macbook-neo-amazon", product: "Apple MacBook Neo (256GB)", category: "Laptops & Tablets", store: "Amazon", sale: 599.99, usual: 699.00, verdict: "ROUTINE", why: "First real cut on the budget Mac, but only $100 off (CNN, 26 Nov).", source: "CNN Underscored, 26 Nov", link: "https://www.amazon.com/s?k=macbook+neo" },

  // ---- HP OmniBook 5 ----
  { id: "hp-omnibook-bestbuy", product: "HP OmniBook 5 14-inch OLED Touch Laptop", category: "Laptops & Tablets", store: "Best Buy", sale: 449.99, usual: 799.99, verdict: "STRONG", why: "$350 off the cheapest OLED laptop in the sale.", source: "TradingView / Benzinga, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=hp+omnibook+5+14+oled" },

  // ---- iPad mini ----
  { id: "ipad-mini-amazon", product: "Apple iPad mini (A17 Pro, 128GB)", category: "Laptops & Tablets", store: "Amazon", sale: 599.00, usual: 699.00, verdict: "ROUTINE", why: "$100 off, but the same cut has run most of the month.", source: "9to5Toys, 23 Nov", link: "https://www.amazon.com/s?k=ipad+mini+a17" },

  // ---- Nintendo Switch 2 + Mario Kart World ----
  { id: "switch2-amazon", product: "Nintendo Switch 2 + Mario Kart World Bundle", category: "Gaming", store: "Amazon", sale: 499.99, usual: 549.99, verdict: "STRONG", why: "The only console price cut this Black Friday (Nintendo, 12 Nov).", source: "Nintendo announcement, 12 Nov", link: "https://www.amazon.com/s?k=nintendo+switch+2+mario+kart+world+bundle" },
  { id: "switch2-walmart", product: "Nintendo Switch 2 + Mario Kart World Bundle", category: "Gaming", store: "Walmart", sale: 499.00, usual: 549.99, verdict: "STRONG", why: "The only console price cut this Black Friday; $0.99 under Amazon.", source: "Nintendo announcement, 12 Nov", link: "https://www.walmart.com/search?q=nintendo+switch+2+mario+kart+world+bundle" },
  { id: "switch2-bestbuy", product: "Nintendo Switch 2 + Mario Kart World Bundle", category: "Gaming", store: "Best Buy", sale: 499.99, usual: 549.99, verdict: "STRONG", why: "The only console price cut this Black Friday (Nintendo, 12 Nov).", source: "Nintendo announcement, 12 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=nintendo+switch+2+mario+kart+world+bundle" },

  // ---- DualSense controller ----
  { id: "dualsense-amazon", product: "PlayStation DualSense Wireless Controller (White)", category: "Gaming", store: "Amazon", sale: 54.00, usual: 74.99, verdict: "STRONG", why: "$20 off in Sony's official Black Friday sale.", source: "PlayStation Direct / 2ndshift, 26 Nov", link: "https://www.amazon.com/s?k=dualsense+wireless+controller+white" },
  { id: "dualsense-bestbuy", product: "PlayStation DualSense Wireless Controller (White)", category: "Gaming", store: "Best Buy", sale: 54.00, usual: 74.99, verdict: "STRONG", why: "$20 off; Amazon, Target and Best Buy all match it.", source: "FullCleared, 25 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=dualsense+wireless+controller" },
  { id: "dualsense-target", product: "PlayStation DualSense Wireless Controller (White)", category: "Gaming", store: "Target", sale: 54.00, usual: 74.99, verdict: "STRONG", why: "$20 off; same price at Amazon and Best Buy.", source: "FullCleared, 25 Nov", link: "https://www.target.com/s?searchTerm=dualsense+wireless+controller" },

  // ---- NBA 2K27 PS5 ----
  { id: "nba2k27-target", product: "NBA 2K27 (PlayStation 5)", category: "Gaming", store: "Target", sale: 29.99, usual: 67.99, verdict: "STRONG", why: "56% off a current-season sports game.", source: "TradingView / Benzinga, 27 Nov", link: "https://www.target.com/s?searchTerm=nba+2k27+ps5" },

  // ---- Dyson V15 Detect Absolute ----
  { id: "dyson-v15-amazon", product: "Dyson V15 Detect Absolute + Car Kit", category: "Home & Kitchen", store: "Amazon", sale: 599.99, usual: 889.99, verdict: "STRONG", why: "$290 off Dyson's top Detect model (CNN, 25 Nov).", source: "CNN Underscored, 25 Nov", link: "https://www.amazon.com/s?k=dyson+v15+detect+absolute" },
  { id: "dyson-v15-walmart", product: "Dyson V15 Detect Absolute + Car Kit", category: "Home & Kitchen", store: "Walmart", sale: 599.99, usual: 889.99, verdict: "STRONG", why: "$290 off; Amazon matches this price exactly.", source: "Walmart Black Friday sale, 23 Nov", link: "https://www.walmart.com/search?q=dyson+v15+detect+absolute" },

  // ---- Dyson V8 Cyclone ----
  { id: "dyson-v8-amazon", product: "Dyson V8 Cyclone + Car Cleaning Kit", category: "Home & Kitchen", store: "Amazon", sale: 299.99, usual: 449.99, verdict: "STRONG", why: "Best-value Dyson at $300 (CNN's top pick, 25 Nov).", source: "CNN Underscored, 25 Nov", link: "https://www.amazon.com/s?k=dyson+v8+cyclone" },
  { id: "dyson-v8-walmart", product: "Dyson V8 Cyclone + Car Cleaning Kit", category: "Home & Kitchen", store: "Walmart", sale: 299.99, usual: 449.99, verdict: "STRONG", why: "Best-value Dyson at $300; Amazon matches it.", source: "Walmart Black Friday sale, 23 Nov", link: "https://www.walmart.com/search?q=dyson+v8+cyclone" },

  // ---- Dyson V9 Motorbar ----
  { id: "dyson-v9-amazon", product: "Dyson V9 Motorbar Cordless Vacuum", category: "Home & Kitchen", store: "Amazon", sale: 269.99, usual: 599.99, verdict: "STRONG", why: "55% off; the biggest Dyson percentage cut we checked.", source: "ProductBible / Dyson, 17 Nov", link: "https://www.amazon.com/s?k=dyson+v9+motorbar" },

  // ---- Roborock Q7 M5+ ----
  { id: "roborock-q7-amazon", product: "Roborock Q7 M5+ Robot Vacuum & Mop", category: "Home & Kitchen", store: "Amazon", sale: 199.99, usual: 359.99, verdict: "STRONG", why: "44% off the entry robot vacuum with self-empty dock.", source: "ToolGuider, 21 Nov", link: "https://www.amazon.com/s?k=roborock+q7+m5" },

  // ---- KitchenAid Deluxe mixer ----
  { id: "kitchenaid-walmart", product: "KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer", category: "Home & Kitchen", store: "Walmart", sale: 279.00, usual: 449.99, verdict: "ROUTINE", why: "Good price, but Walmart has held $279 since 11 Nov — not a new cut.", source: "Inksight, 26 Nov", link: "https://www.walmart.com/search?q=kitchenaid+deluxe+4.5+stand+mixer" },

  // ---- Keurig K-Duo ----
  { id: "keurig-kduo-amazon", product: "Keurig K-Duo Hot & Iced Coffee Maker", category: "Home & Kitchen", store: "Amazon", sale: 130.00, usual: 219.99, verdict: "STRONG", why: "41% off; brews a cup or a full carafe.", source: "Inksight, 26 Nov", link: "https://www.amazon.com/s?k=keurig+k-duo" },

  // ---- Ninja Flip ----
  { id: "ninja-flip-amazon", product: "Ninja Flip Toaster Oven & Air Fryer (SP151)", category: "Home & Kitchen", store: "Amazon", sale: 140.00, usual: 249.99, verdict: "STRONG", why: "44% off; flips up to save counter space.", source: "Inksight, 26 Nov", link: "https://www.amazon.com/s?k=ninja+flip+toaster+oven+air+fryer+sp151" },

  // ---- Apple Watch Series 12 ----
  { id: "watch-12-amazon", product: "Apple Watch Series 12 (42mm GPS)", category: "Wearables", store: "Amazon", sale: 299.00, usual: 399.00, verdict: "STRONG", why: "$100 off the newest Watch (AppleInsider, 27 Nov).", source: "AppleInsider, 27 Nov", link: "https://www.amazon.com/s?k=apple+watch+series+12" },
  { id: "watch-12-walmart", product: "Apple Watch Series 12 (42mm GPS)", category: "Wearables", store: "Walmart", sale: 299.00, usual: 399.00, verdict: "STRONG", why: "$100 off; Amazon matches this price exactly.", source: "CNN Underscored, 26 Nov", link: "https://www.walmart.com/search?q=apple+watch+series+12" },

  // ---- AirTag 2 ----
  { id: "airtag-2-amazon", product: "Apple AirTag 2 (single)", category: "Wearables", store: "Amazon", sale: 18.00, usual: 29.00, verdict: "STRONG", why: "$11 off the new tracker; $18 at three stores today.", source: "CNN Underscored, 27 Nov", link: "https://www.amazon.com/s?k=apple+airtag+2" },
  { id: "airtag-2-walmart", product: "Apple AirTag 2 (single)", category: "Wearables", store: "Walmart", sale: 18.00, usual: 29.00, verdict: "STRONG", why: "$11 off; Amazon and Best Buy match it.", source: "CNN Underscored, 27 Nov", link: "https://www.walmart.com/search?q=apple+airtag+2" },
  { id: "airtag-2-target", product: "Apple AirTag 2 (single)", category: "Wearables", store: "Target", sale: 19.00, usual: 29.00, verdict: "STRONG", why: "$10 off; a dollar more than Amazon and Walmart.", source: "CNN Underscored, 27 Nov", link: "https://www.target.com/s?searchTerm=apple+airtag+2" },

  // ---- Samsung 9100 Pro SSD ----
  { id: "samsung-ssd-amazon", product: "Samsung 9100 Pro 2TB SSD", category: "Accessories", store: "Amazon", sale: 349.99, usual: 679.97, verdict: "STRONG", why: "49% off a flagship Gen5 drive (TradingView, 27 Nov).", source: "TradingView / Benzinga, 27 Nov", link: "https://www.amazon.com/s?k=samsung+9100+pro+2tb" },

  // ---- Galaxy S26 FE ----
  { id: "galaxy-s26fe-bestbuy", product: "Samsung Galaxy S26 FE Smartphone", category: "Accessories", store: "Best Buy", sale: 499.99, usual: 699.99, verdict: "STRONG", why: "$200 off the new FE phone.", source: "TradingView / Benzinga, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=samsung+galaxy+s26+fe" },

  // ---- Kindle Paperwhite ----
  { id: "kindle-target", product: "Amazon Kindle Paperwhite (16GB)", category: "Accessories", store: "Target", sale: 129.99, usual: 199.99, verdict: "STRONG", why: "$70 off the e-reader (Target sale, 27 Nov).", source: "TradingView / Benzinga, 27 Nov", link: "https://www.target.com/s?searchTerm=kindle+paperwhite" },
];
