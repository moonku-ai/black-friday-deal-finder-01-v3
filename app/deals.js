// True Price — deal data. Every price was read on 28 Nov 2026 from the named
// deals roundup (see `src`); `sale` is the Black Friday price, `usual` the
// price the roundup names as the regular price. `sig` is the honesty signal
// and `why` is the one-line evidence for it. `key` groups one product sold
// at two or more stores for the cross-store compare section.
export const CHECKED = "28 Nov 2026";
export const CATEGORIES = ["TV", "Laptop", "Audio", "Phone", "Tablet", "Gaming", "Smart Home", "Kitchen", "Home", "Toys", "Wearables", "PC Parts"];

const STORE_SEARCH = {
  Amazon: (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q),
  "Best Buy": (q) => "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q),
  Walmart: (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q),
  Target: (q) => "https://www.target.com/s?searchTerm=" + encodeURIComponent(q),
  Costco: (q) => "https://www.costco.com/CatalogSearch?dept=All&keyword=" + encodeURIComponent(q),
  "B&H": (q) => "https://www.bhphotovideo.com/c/search?q=" + encodeURIComponent(q),
  "Home Depot": (q) => "https://www.homedepot.com/s/" + encodeURIComponent(q),
};

export function storeUrl(store, query) {
  const fn = STORE_SEARCH[store];
  return fn ? fn(query) : "#";
}

// [id, name, category, store, sale, usual, source, signal, evidence, productKey, searchQuery]
const RAW = [
  // ---- TV ----
  ["d01", "Hisense 98-inch QD5 QLED 4K TV", "TV", "Best Buy", 799.99, 2499.99, "The Shortcut, 27 Nov", "NEW LOW", "Lowest tracked price; $1,700 under list.", "", "Hisense 98 QD5 TV"],
  ["d02", "LG 65-inch C6 OLED 4K TV", "TV", "Best Buy", 1399.99, 2699.99, "The Shortcut, 27 Nov", "NEW LOW", "Lowest tracked price; 48% under list.", "", "LG C6 65 OLED TV"],
  ["d03", "TCL 65-inch 4K Fire TV (2026)", "TV", "Best Buy", 229.99, 469.99, "BeeBulletin, 27 Nov", "STRONG", "$240 off a current 2026 model.", "", "TCL 65 4K Fire TV"],
  ["d04", "Samsung 65-inch U8000H Crystal UHD 4K TV", "TV", "Costco", 300.00, 538.00, "WalletHub, 24 Nov", "STRONG", "$238 under the pre-Black Friday price.", "", "Samsung U8000H 65 TV"],
  ["d05", "Hisense 100-inch QD7 QLED 4K TV", "TV", "Costco", 999.99, 1699.99, "BuyVia, 25 Nov", "NEW LOW", "Lowest tracked price for a 100-inch set.", "", "Hisense 100 QD7 TV"],
  ["d06", "TCL 75-inch QM8L Mini-LED 4K TV", "TV", "Amazon", 1397.99, 2999.99, "PC Guide, 27 Nov", "NEW LOW", "$1,602 off list; lowest tracked price.", "", "TCL 75 QM8L TV"],
  ["d07", "Sony 77-inch BRAVIA 6 OLED 4K TV", "TV", "Amazon", 1798.00, 2999.99, "PC Guide, 27 Nov", "STRONG", "$1,202 off list on a flagship OLED.", "", "Sony BRAVIA 6 77 OLED TV"],
  ["d08", "LG 77-inch C6 OLED 4K TV", "TV", "Amazon", 1899.99, 2499.99, "PC Guide, 27 Nov", "STRONG", "$600 off the 77-inch OLED.", "", "LG C6 77 OLED TV"],
  ["d09", "Roku 65-inch OLED Pro Series 4K TV", "TV", "Amazon", 799.99, 1199.99, "Sun Report, 25 Nov", "STRONG", "$400 off; under $800 for 65-inch OLED.", "", "Roku 65 OLED Pro TV"],
  ["d10", "Hisense 65-inch H5R1 4K Roku TV", "TV", "Walmart", 228.00, 398.00, "TradingView, 27 Nov", "STRONG", "$170 off; cheapest 65-inch 4K in the sale.", "", "Hisense H5R1 65 TV"],
  ["d85", "Sony 65-inch BRAVIA 6 OLED 4K TV", "TV", "Amazon", 1198.00, 1999.99, "Pete Matheson, 26 Nov", "STRONG", "$802 under list; tracked low this month.", "", "Sony BRAVIA 6 65 OLED TV"],
  // ---- Laptop ----
  ["d11", "Apple MacBook Air 13-inch, M5 (16GB, 512GB)", "Laptop", "Amazon", 989.10, 1299.00, "Mashable, 24 Nov", "NEW LOW", "Under $1,000 for the first time; $310 off.", "macbook-air-m5-13", "MacBook Air M5 13"],
  ["d12", "Apple MacBook Air 13-inch, M5 (16GB, 512GB)", "Laptop", "Best Buy", 1049.00, 1299.00, "TradingView, 27 Nov", "STRONG", "$250 off; Amazon is $60 cheaper.", "macbook-air-m5-13", "MacBook Air M5 13"],
  ["d13", "Apple MacBook Neo 13-inch (256GB)", "Laptop", "Amazon", 599.00, 699.00, "TradingView, 27 Nov", "STRONG", "$100 off the budget MacBook.", "macbook-neo-256", "MacBook Neo 13"],
  ["d14", "Apple MacBook Neo 13-inch (256GB)", "Laptop", "Best Buy", 649.00, 699.00, "Pete Matheson, 26 Nov", "ROUTINE", "Only $50 off; Amazon sells it for $599.", "macbook-neo-256", "MacBook Neo 13"],
  ["d15", "HP OmniBook 5 14-inch OLED touchscreen laptop", "Laptop", "Best Buy", 449.99, 799.99, "TradingView, 27 Nov", "NEW LOW", "$350 off; cheapest OLED laptop in the sale.", "", "HP OmniBook 5 14 OLED"],
  ["d16", "Dell 15.6-inch laptop (Core 3, 8GB, 256GB)", "Laptop", "Amazon", 399.00, 514.00, "RedmondPie, 27 Nov", "ROUTINE", "$115 off an entry-level machine.", "", "Dell 15.6 laptop Core 3"],
  ["d17", "Lenovo Legion Pro 7i gaming laptop", "Laptop", "B&H", 3999.99, 5299.99, "TradingView, 27 Nov", "STRONG", "$1,300 off the flagship gaming laptop.", "", "Lenovo Legion Pro 7i"],
  ["d18", "MSI Prestige 16 Flip laptop", "Laptop", "Amazon", 1789.00, 2149.00, "PC Guide, 27 Nov", "STRONG", "$360 off the 2-in-1 creator laptop.", "", "MSI Prestige 16 Flip"],
  ["d19", "HP HyperX OMEN 16 OLED gaming laptop", "Laptop", "Amazon", 2399.00, 3199.00, "PC Guide, 27 Nov", "STRONG", "$800 off the OLED gaming laptop.", "", "HP OMEN 16 OLED laptop"],
  ["d20", "Apple MacBook Air 15-inch, M5 (16GB, 512GB)", "Laptop", "Amazon", 1199.99, 1499.00, "Mashable, 24 Nov", "STRONG", "$300 off the larger Air.", "", "MacBook Air M5 15"],
  // ---- Audio ----
  ["d21", "Apple AirPods Pro 3", "Audio", "Amazon", 149.00, 249.00, "The Shortcut, 27 Nov", "NEW LOW", "Lowest tracked price; $100 off.", "airpods-pro-3", "AirPods Pro 3"],
  ["d22", "Apple AirPods Pro 3", "Audio", "Walmart", 149.00, 249.00, "The Shortcut, 27 Nov", "NEW LOW", "Same $149 low as Amazon.", "airpods-pro-3", "AirPods Pro 3"],
  ["d23", "Apple AirPods Pro 3", "Audio", "Target", 149.99, 249.99, "TradingView, 27 Nov", "STRONG", "$100 off; a dollar more than Amazon.", "airpods-pro-3", "AirPods Pro 3"],
  ["d24", "Sony WH-1000XM5 noise-cancelling headphones", "Audio", "Best Buy", 169.00, 398.00, "The Shortcut, 27 Nov", "NEW LOW", "$229 off the flagship ANC headphones.", "", "Sony WH-1000XM5"],
  ["d25", "Bose QuietComfort Headphones (2nd Gen)", "Audio", "Amazon", 199.00, 359.00, "Sun Report, 25 Nov", "NEW LOW", "Lowest tracked price; $160 off.", "bose-qc-2", "Bose QuietComfort Headphones"],
  ["d26", "Bose QuietComfort Headphones (2nd Gen)", "Audio", "Costco", 180.00, 320.00, "DealNews, 26 Nov", "STRONG", "$19 cheaper than Amazon's price.", "bose-qc-2", "Bose QuietComfort Headphones"],
  ["d27", "Beats Studio Pro over-ear headphones", "Audio", "Walmart", 99.00, 299.00, "TradingView, 27 Nov", "NEW LOW", "$200 off; lowest tracked price.", "beats-studio-pro", "Beats Studio Pro"],
  ["d28", "Beats Studio Pro over-ear headphones", "Audio", "Amazon", 149.00, 299.00, "RedmondPie, 27 Nov", "STRONG", "$150 off, but Walmart is $50 cheaper.", "beats-studio-pro", "Beats Studio Pro"],
  ["d29", "Sonos Beam Gen 2 soundbar", "Audio", "Amazon", 339.00, 500.00, "RedmondPie, 27 Nov", "STRONG", "$161 off the soundbar.", "", "Sonos Beam Gen 2"],
  ["d30", "Bose SoundLink Micro (2nd Gen) speaker", "Audio", "Amazon", 79.00, 129.00, "PopSci, 24 Nov", "STRONG", "$50 off the pocket speaker.", "", "Bose SoundLink Micro"],
  // ---- Phone ----
  ["d31", "Samsung Galaxy S26 Ultra 256GB (unlocked)", "Phone", "Amazon", 949.99, 1399.99, "The Shortcut, 27 Nov", "NEW LOW", "$450 off the flagship phone.", "", "Samsung Galaxy S26 Ultra"],
  ["d32", "Samsung Galaxy S26 FE (unlocked)", "Phone", "Best Buy", 499.99, 699.99, "TradingView, 27 Nov", "STRONG", "$200 off the fan-edition phone.", "", "Samsung Galaxy S26 FE"],
  ["d33", "Google Pixel 11 Pro (unlocked)", "Phone", "Amazon", 749.00, 1099.00, "RedmondPie, 27 Nov", "NEW LOW", "$350 off the new Pixel Pro.", "", "Google Pixel 11 Pro"],
  ["d34", "Google Pixel 10 (unlocked)", "Phone", "Amazon", 593.00, 793.00, "RedmondPie, 27 Nov", "STRONG", "$200 off last year's Pixel.", "", "Google Pixel 10"],
  ["d35", "Apple iPhone Air", "Phone", "Best Buy", 799.00, 1099.00, "The Shortcut, 27 Nov", "STRONG", "$300 off the thinnest iPhone.", "", "iPhone Air"],
  ["d36", "Apple iPhone 16 Plus 128GB (unlocked)", "Phone", "Amazon", 799.99, 829.99, "Mashable, 24 Nov", "ROUTINE", "Only $30 off; barely a sale.", "", "iPhone 16 Plus"],
  // ---- Tablet ----
  ["d37", "Apple iPad A16, 128GB Wi-Fi", "Tablet", "Amazon", 379.00, 449.00, "Mashable, 24 Nov", "INFLATED", "Above the $349 launch price — not a real deal.", "ipad-a16", "iPad A16"],
  ["d38", "Apple iPad A16, 128GB Wi-Fi", "Tablet", "Target", 379.99, 449.00, "The Shortcut, 27 Nov", "INFLATED", "Above the $349 launch price; same as Amazon.", "ipad-a16", "iPad A16"],
  ["d39", "Apple iPad mini, A17 Pro (128GB)", "Tablet", "Amazon", 499.00, 599.00, "Mashable, 24 Nov", "STRONG", "$100 off the small iPad.", "", "iPad mini A17 Pro"],
  ["d40", "Apple iPad Air 11-inch, M4 (128GB)", "Tablet", "Amazon", 649.00, 749.00, "Mashable, 24 Nov", "STRONG", "$100 off the M4 Air.", "", "iPad Air M4 11"],
  ["d41", "Samsung Galaxy Tab A11+", "Tablet", "Amazon", 199.00, 299.00, "RedmondPie, 27 Nov", "STRONG", "$100 off the budget tablet.", "", "Samsung Galaxy Tab A11+"],
  ["d42", "Amazon Kindle Paperwhite (2024)", "Tablet", "Amazon", 129.99, 199.99, "TradingView, 27 Nov", "NEW LOW", "$70 off; lowest tracked price.", "", "Kindle Paperwhite"],
  // ---- Gaming ----
  ["d43", "Nintendo Switch 2 + Mario Kart World bundle", "Gaming", "Walmart", 499.00, 549.99, "The Shortcut, 27 Nov", "STRONG", "$51 off the bundle everyone wants.", "", "Nintendo Switch 2 Mario Kart bundle"],
  ["d44", "Meta Quest 3S 128GB VR headset", "Gaming", "Walmart", 297.00, 349.99, "The Shortcut, 27 Nov", "STRONG", "$53 off the VR headset.", "", "Meta Quest 3S 128GB"],
  ["d45", "PlayStation DualSense wireless controller", "Gaming", "Walmart", 54.00, 74.99, "The Shortcut, 27 Nov", "STRONG", "$21 off the PS5 controller.", "", "PlayStation DualSense controller"],
  ["d46", "NBA 2K27 (PlayStation 5)", "Gaming", "Target", 29.99, 67.99, "TradingView, 27 Nov", "NEW LOW", "56% off the new basketball game.", "", "NBA 2K27 PS5"],
  ["d47", "EA Sports FC 27 (PlayStation 5)", "Gaming", "Amazon", 29.00, 69.00, "WorldData, 21 Nov", "NEW LOW", "58% off the new football game.", "", "EA Sports FC 27 PS5"],
  ["d48", "Logitech G502 X gaming mouse", "Gaming", "Amazon", 39.99, 99.99, "PC Guide, 27 Nov", "NEW LOW", "$60 off; lowest tracked price.", "", "Logitech G502 X"],
  ["d49", "Logitech G29 racing wheel", "Gaming", "Target", 230.00, 330.00, "RetailShout, 20 Nov", "STRONG", "$100 off the racing wheel.", "", "Logitech G29 racing wheel"],
  ["d50", "Acer Predator X32 X 4K QD-OLED 240Hz monitor", "Gaming", "Amazon", 649.99, 999.99, "PC Guide, 27 Nov", "NEW LOW", "$350 off the 4K OLED gaming monitor.", "", "Acer Predator X32 X monitor"],
  // ---- Smart Home ----
  ["d51", "Amazon Fire TV Stick 4K (2026)", "Smart Home", "Amazon", 19.99, 59.99, "The Shortcut, 27 Nov", "NEW LOW", "67% off; lowest tracked price.", "", "Fire TV Stick 4K"],
  ["d52", "Amazon Fire TV Stick 4K Max", "Smart Home", "Amazon", 44.00, 85.00, "RedmondPie, 27 Nov", "STRONG", "$41 off the faster stick.", "", "Fire TV Stick 4K Max"],
  ["d53", "Amazon Echo Show 21", "Smart Home", "Amazon", 349.99, 499.99, "PopSci, 24 Nov", "STRONG", "$150 off the big smart display.", "", "Amazon Echo Show 21"],
  ["d54", "Amazon Echo Studio smart speaker", "Smart Home", "Amazon", 159.99, 219.99, "The Shortcut, 27 Nov", "STRONG", "$60 off the best-sounding Echo.", "", "Amazon Echo Studio"],
  ["d55", "Ring Battery Doorbell 2K", "Smart Home", "Amazon", 39.99, 99.99, "top10-best, 12 Nov", "NEW LOW", "60% off the video doorbell.", "", "Ring Battery Doorbell 2K"],
  ["d56", "Amazon Echo Spot (2nd Gen)", "Smart Home", "Amazon", 84.00, 219.00, "WorldData, 21 Nov", "NEW LOW", "62% off the bedside smart clock.", "", "Amazon Echo Spot"],
  ["d57", "Roku Streaming Stick HD", "Smart Home", "Amazon", 19.00, 40.00, "RedmondPie, 27 Nov", "STRONG", "$21 off the cheapest streamer.", "", "Roku Streaming Stick HD"],
  ["d58", "Amazon Fire TV Cube", "Smart Home", "Amazon", 89.99, 199.99, "PopSci, 24 Nov", "NEW LOW", "$110 off the fastest Fire TV.", "", "Amazon Fire TV Cube"],
  // ---- Kitchen ----
  ["d59", "Ninja Air Fryer XL", "Kitchen", "Amazon", 89.99, 179.99, "PopSci, 24 Nov", "NEW LOW", "Half price on the big air fryer.", "", "Ninja Air Fryer XL"],
  ["d60", "Ninja Creami 11-in-1 ice cream maker", "Kitchen", "Best Buy", 179.99, 249.99, "Houston News, 23 Nov", "STRONG", "$70 off the ice cream maker.", "", "Ninja Creami 11-in-1"],
  ["d61", "Breville Barista Express espresso machine", "Kitchen", "Amazon", 494.95, 699.95, "PopSci, 24 Nov", "STRONG", "$205 off the grind-and-brew machine.", "", "Breville Barista Express"],
  ["d62", "Instant Pot Duo 6 Qt 7-in-1 pressure cooker", "Kitchen", "Amazon", 59.00, 109.00, "RedmondPie, 27 Nov", "STRONG", "$50 off the classic pressure cooker.", "", "Instant Pot Duo 6 Qt"],
  ["d63", "KitchenAid 5.5 Qt Bowl-Lift stand mixer", "Kitchen", "Target", 300.00, 500.00, "RetailShout, 20 Nov", "NEW LOW", "$200 off the stand mixer.", "", "KitchenAid 5.5 Qt stand mixer"],
  ["d64", "Ninja Professional Plus Blender Duo", "Kitchen", "Target", 78.00, 130.00, "RetailShout, 20 Nov", "STRONG", "$52 off the blender duo.", "", "Ninja Professional Plus Blender"],
  ["d65", "Vitamix Propel 410 blender", "Kitchen", "Target", 170.00, 300.00, "RetailShout, 20 Nov", "NEW LOW", "$130 off the Vitamix.", "", "Vitamix Propel 410"],
  ["d66", "Nespresso Vertuo Next coffee maker", "Kitchen", "Amazon", 123.00, 189.00, "Houston News, 23 Nov", "STRONG", "$66 off the espresso maker.", "", "Nespresso Vertuo Next"],
  // ---- Home ----
  ["d67", "Dyson V9 Motorbar cordless vacuum", "Home", "Amazon", 269.95, 599.99, "PopSci, 24 Nov", "NEW LOW", "$330 off; lowest tracked price.", "", "Dyson V9 Motorbar"],
  ["d68", "Dyson V15 Detect cordless vacuum", "Home", "Target", 550.00, 750.00, "RetailShout, 20 Nov", "STRONG", "$200 off the laser-detect vacuum.", "dyson-v15", "Dyson V15 Detect"],
  ["d69", "Dyson V15 Detect cordless vacuum", "Home", "Amazon", 598.50, 849.99, "PopSci, 24 Nov", "STRONG", "$251 off, but Target is $48 cheaper.", "dyson-v15", "Dyson V15 Detect"],
  ["d70", "Shark PowerDetect Speed cordless vacuum", "Home", "Best Buy", 199.99, 499.99, "Neeshu, 21 Nov", "NEW LOW", "$300 off the cordless vacuum.", "", "Shark PowerDetect Speed vacuum"],
  ["d71", "iRobot Roomba 105 Combo vacuum + mop", "Home", "Amazon", 169.00, 319.99, "top10-best, 12 Nov", "NEW LOW", "47% off the vacuum-and-mop robot.", "", "iRobot Roomba 105 Combo"],
  ["d72", "Wyze Wireless Duo Cam video doorbell", "Home", "Home Depot", 66.00, 114.00, "WalletHub, 24 Nov", "STRONG", "$48 off the two-camera doorbell.", "", "Wyze Duo Cam doorbell"],
  ["d86", "Roborock Saros 20 Flow robot vacuum + mop", "Home", "Amazon", 1299.99, 1699.99, "PopSci, 24 Nov", "STRONG", "$400 off the flagship robot vacuum.", "", "Roborock Saros 20 Flow"],
  // ---- Toys ----
  ["d73", "LEGO Star Wars Battle Droid with STAP", "Toys", "Amazon", 83.99, 139.99, "PopSci, 24 Nov", "STRONG", "$56 off the Star Wars set.", "", "LEGO Star Wars Battle Droid"],
  ["d74", "LEGO Creator 3-in-1 T. rex", "Toys", "Amazon", 41.99, 59.99, "PopSci, 24 Nov", "STRONG", "$18 off the dinosaur set.", "", "LEGO Creator T. rex"],
  ["d75", "Magna-Tiles Classic 100-piece set", "Toys", "Amazon", 83.99, 119.99, "PopSci, 24 Nov", "STRONG", "$36 off the magnetic tiles.", "", "Magna-Tiles 100 piece"],
  ["d76", "LEGO Botanicals Mini Bonsai Trees", "Toys", "Amazon", 44.99, 64.99, "PopSci, 24 Nov", "STRONG", "$20 off the botanical set.", "", "LEGO Botanicals Mini Bonsai"],
  ["d77", "LEGO Marvel Avengers Tower", "Toys", "Target", 60.00, 100.00, "RetailShout, 20 Nov", "STRONG", "$40 off the Marvel set.", "", "LEGO Marvel Avengers Tower"],
  ["d78", "Hot Wheels Monster Trucks All-Terrain RC", "Toys", "Amazon", 41.99, 59.99, "PopSci, 24 Nov", "STRONG", "$18 off the RC truck.", "", "Hot Wheels Monster Trucks RC"],
  // ---- Wearables ----
  ["d79", "Apple Watch SE 3 (GPS, 40mm)", "Wearables", "Amazon", 179.00, 249.00, "Mashable, 24 Nov", "STRONG", "$70 off the new SE watch.", "", "Apple Watch SE 3"],
  ["d80", "Apple Watch Series 12 (GPS, 42mm)", "Wearables", "Amazon", 329.00, 399.00, "Neeshu, 21 Nov", "STRONG", "$70 off the new Series 12.", "", "Apple Watch Series 12"],
  ["d81", "Oura Ring 5 smart ring", "Wearables", "Amazon", 299.00, 399.00, "RedmondPie, 27 Nov", "STRONG", "$100 off the smart ring.", "", "Oura Ring 5"],
  // ---- PC Parts ----
  ["d82", "Samsung 9100 PRO 2TB PCIe 5.0 SSD", "PC Parts", "Amazon", 349.99, 679.97, "TradingView, 27 Nov", "STRONG", "$330 off the fastest Gen5 SSD.", "", "Samsung 9100 PRO 2TB SSD"],
  ["d83", "AMD Ryzen 7 9800X3D processor", "PC Parts", "Amazon", 400.00, 479.00, "GameGavel, 25 Nov", "STRONG", "$79 off with coupon; lowest in 90 days.", "", "AMD Ryzen 7 9800X3D"],
  ["d84", "Samsung 990 PRO 4TB Gen4 SSD", "PC Parts", "Amazon", 699.99, 1099.99, "GameGavel, 25 Nov", "STRONG", "$400 off list on the 4TB drive.", "", "Samsung 990 PRO 4TB SSD"],
];

export const DEALS = RAW.map(([id, name, cat, store, sale, usual, src, sig, why, key, q]) => ({
  id, name, cat, store, sale, usual, src, sig, why, key,
  url: storeUrl(store, q),
  pct: Math.round((1 - sale / usual) * 100),
  save: Math.round((usual - sale) * 100) / 100,
}));
