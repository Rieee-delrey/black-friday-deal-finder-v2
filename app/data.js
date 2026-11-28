// Deal Beacon data: every deal below was checked on 28 Nov 2026 (01:30 UTC)
// by reading a deals roundup that names the store and the price. The `src`
// field names that roundup. Prices are the sale price (p) and the usual
// price (w) the source showed; the discount is computed from those two
// numbers, never typed in. `u` is the store's own search page for the
// product, so the link opens matching products at that store.
export const CHECKED = '28 Nov 2026, 01:30 UTC';
export const CHECKED_ISO = '2026-11-28T01:30:00Z';

// v: NEW LOW = cheapest verifiable price anywhere right now.
//    STRONG = a big real cut on a real usual price.
//    FAIR   = a real cut, but small or seen before.
export const DEALS = [
  // ---- TVs ----
  { i: 'hisense-h5r1-65', t: 'Hisense 65-inch H5R1 4K Roku TV', s: 'Walmart', c: 'TVs', p: 228, w: 398, v: 'STRONG', y: '$170 off a 65-inch 4K set; the cheapest big TV of the weekend.', src: 'TradingView / Benzinga', u: 'https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV' },
  { i: 'tcl-s4cf-65', t: 'TCL 65-inch S4CF 4K Fire TV', s: 'Best Buy', c: 'TVs', p: 229.99, w: 469.99, v: 'STRONG', y: 'Half price on a 65-inch 4K Fire TV with Dolby Vision.', src: 'FINCHANNEL', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+S4CF+4K+Fire+TV' },
  { i: 'hisense-qd5-98', t: 'Hisense 98-inch QD5 4K Fire TV', s: 'Best Buy', c: 'TVs', p: 799.99, w: 2499.99, v: 'NEW LOW', y: 'Doorbuster: $1,700 off the biggest screen in the sale, while stock lasts.', src: 'The Shortcut', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+4K+Fire+TV' },
  { i: 'lg-c6-65-bb', t: 'LG 65-inch C6 OLED evo TV', s: 'Best Buy', c: 'TVs', p: 1399.99, w: 2699.99, v: 'NEW LOW', y: 'OLED flagship at its lowest listed price; same price at Amazon.', src: 'The Shortcut', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+65-inch+C6+OLED+TV' },
  { i: 'lg-c6-65-amz', t: 'LG 65-inch C6 OLED evo TV', s: 'Amazon', c: 'TVs', p: 1399.99, w: 2699.99, v: 'NEW LOW', y: 'OLED flagship at its lowest listed price; same price at Best Buy.', src: 'Product Bible', u: 'https://www.amazon.com/s?k=LG+65-inch+C6+OLED+TV' },
  { i: 'hisense-u7-65', t: 'Hisense 65-inch U7 Mini-LED TV', s: 'Amazon', c: 'TVs', p: 797.99, w: 1497.99, v: 'NEW LOW', y: 'Lowest Amazon price on this Mini-LED set, per the roundup.', src: 'Product Bible', u: 'https://www.amazon.com/s?k=Hisense+65-inch+U7+Mini-LED+TV' },
  { i: 'tcl-qm8l-65', t: 'TCL 65-inch QM8L Mini-LED TV', s: 'Amazon', c: 'TVs', p: 997.99, w: 2499.99, v: 'STRONG', y: '60% off a Mini-LED flagship; $1,500 under its list price.', src: 'Product Bible', u: 'https://www.amazon.com/s?k=TCL+65-inch+QM8L+TV' },
  { i: 'vizio-75q', t: 'VIZIO 75-inch Quantum 4K QLED TV', s: 'Walmart', c: 'TVs', p: 348, w: 428, v: 'FAIR', y: 'Real cut, but only $80 off a 75-inch set that often sells near $400.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=VIZIO+75-inch+Quantum+4K+QLED+TV' },
  { i: 'hiro-43', t: 'Hiro 43-inch Roku TV (1080p)', s: 'Target', c: 'TVs', p: 79.99, w: 179.99, v: 'STRONG', y: 'Cheapest TV in the whole finder; $100 off, though it is 1080p, not 4K.', src: 'FINCHANNEL', u: 'https://www.target.com/s?searchTerm=Hiro+43-inch+Roku+TV' },
  // ---- Laptops ----
  { i: 'omnibook5-14-oled', t: 'HP OmniBook 5 14-inch OLED Touchscreen Laptop', s: 'Best Buy', c: 'Laptops', p: 449.99, w: 799.99, v: 'STRONG', y: '$350 off an OLED touchscreen laptop under $450.', src: 'TradingView / Benzinga', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED+laptop' },
  { i: 'mba13-m5-amz', t: 'Apple MacBook Air 13-inch (M5, 16GB, 512GB)', s: 'Amazon', c: 'Laptops', p: 999, w: 1299, v: 'NEW LOW', y: 'Record low on the current MacBook Air; $50 under Best Buy.', src: 'TechResearchOnline', u: 'https://www.amazon.com/s?k=MacBook+Air+13-inch+M5' },
  { i: 'mba13-m5-bb', t: 'Apple MacBook Air 13-inch (M5, 16GB, 512GB)', s: 'Best Buy', c: 'Laptops', p: 1049, w: 1299, v: 'FAIR', y: 'Real $250 cut, but Amazon has the same laptop for $50 less.', src: 'TechResearchOnline', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5' },
  { i: 'mba15-m5-amz', t: 'Apple MacBook Air 15-inch (M5, 16GB, 512GB)', s: 'Amazon', c: 'Laptops', p: 1199, w: 1499, v: 'STRONG', y: '$300 off the 15-inch M5 Air; $200 under B&H for the same size.', src: 'TechResearchOnline', u: 'https://www.amazon.com/s?k=MacBook+Air+15-inch+M5' },
  { i: 'macbook-neo-amz', t: 'Apple MacBook Neo (8GB, 256GB)', s: 'Amazon', c: 'Laptops', p: 599, w: 699, v: 'FAIR', y: 'Only $100 off, and this price has shown up before; the cheapest MacBook, not the cheapest deal.', src: 'TechResearchOnline', u: 'https://www.amazon.com/s?k=MacBook+Neo' },
  { i: 'macbook-neo-tgt', t: 'Apple MacBook Neo (8GB, 256GB)', s: 'Target', c: 'Laptops', p: 649.99, w: 699.99, v: 'FAIR', y: 'Only $50 off, and Amazon has the same laptop for $599.', src: 'The Shortcut', u: 'https://www.target.com/s?searchTerm=MacBook+Neo' },
  { i: 'mba15-m5-bh', t: 'Apple MacBook Air 15-inch (M5, Midnight)', s: 'B&H', c: 'Laptops', p: 1399, w: 1699, v: 'FAIR', y: '$300 off, but Amazon has the 15-inch M5 Air for $1,199.', src: 'The Digital Picture / B&H', u: 'https://www.bhphotovideo.com/c/search?q=MacBook+Air+15-inch+M5' },
  { i: 'ideapad-slim3x', t: 'Lenovo IdeaPad Slim 3x 15.3-inch (Snapdragon X, 16GB)', s: 'Best Buy', c: 'Laptops', p: 500, w: 850, v: 'STRONG', y: '$350 off a Copilot+ laptop at exactly $500.', src: 'TechResearchOnline', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+IdeaPad+Slim+3x' },
  { i: 'yoga-7a', t: 'Lenovo Yoga 7a 2-in-1 16-inch (Ryzen AI 5, 16GB)', s: 'Best Buy', c: 'Laptops', p: 700, w: 1250, v: 'STRONG', y: '$550 off a 2-in-1 with a big touchscreen.', src: 'TechResearchOnline', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+Yoga+7a+2-in-1' },
  { i: 'nitro-v16', t: 'Acer Nitro V 16 Gaming Laptop (RTX 5060, 16GB, 165Hz)', s: 'Best Buy', c: 'Laptops', p: 1050, w: 1800, v: 'STRONG', y: '$750 off an RTX 5060 gaming laptop; one of the cheapest ways into the 5060.', src: 'TechResearchOnline', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Acer+Nitro+V+16+RTX+5060' },
  { i: 'loq-156', t: 'Lenovo LOQ 15.6-inch Gaming Laptop (RTX 5050)', s: 'Best Buy', c: 'Laptops', p: 1049.99, w: 1499.99, v: 'STRONG', y: '$450 off an RTX 5050 gaming laptop.', src: 'TechResearchOnline', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+LOQ+15.6+RTX+5050' },
  { i: 'dell-16-touch', t: 'Dell 16-inch Touchscreen Laptop (1TB SSD)', s: 'Costco', c: 'Laptops', p: 800, w: 1200, v: 'STRONG', y: '$400 off; needs a Costco membership, warehouse price.', src: 'DealNews', u: 'https://www.costco.com/CatalogSearch?dept=All&keyword=Dell+16-inch+touchscreen+laptop' },
  // ---- Headphones & audio ----
  { i: 'app3-amz', t: 'Apple AirPods Pro 3', s: 'Amazon', c: 'Headphones', p: 149, w: 249, v: 'NEW LOW', y: 'Only time below $169; $30 under the last cut. The earbud deal of the sale.', src: 'CNN Underscored', u: 'https://www.amazon.com/s?k=Apple+AirPods+Pro+3' },
  { i: 'app3-wmt', t: 'Apple AirPods Pro 3', s: 'Walmart', c: 'Headphones', p: 149, w: 249, v: 'NEW LOW', y: 'Matches Amazon at $149, the lowest price anywhere.', src: 'The Shortcut', u: 'https://www.walmart.com/search?q=Apple+AirPods+Pro+3' },
  { i: 'app3-bb', t: 'Apple AirPods Pro 3', s: 'Best Buy', c: 'Headphones', p: 149, w: 249, v: 'NEW LOW', y: 'Matches Amazon at $149, the lowest price anywhere.', src: 'The Shortcut', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3' },
  { i: 'app3-tgt', t: 'Apple AirPods Pro 3', s: 'Target', c: 'Headphones', p: 149.99, w: 249.99, v: 'NEW LOW', y: 'A dollar over the $149 price at Amazon, Walmart and Best Buy.', src: 'The Shortcut', u: 'https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3' },
  { i: 'airpods4', t: 'Apple AirPods 4', s: 'Walmart', c: 'Headphones', p: 89, w: 129.99, v: 'STRONG', y: '$41 off the current base AirPods.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Apple+AirPods+4' },
  { i: 'beats-solo4', t: 'Beats Solo 4 On-Ear Headphones', s: 'Target', c: 'Headphones', p: 79.99, w: 199.99, v: 'STRONG', y: '60% off; the cheapest way into Beats on-ear sound.', src: 'TradingView / Benzinga', u: 'https://www.target.com/s?searchTerm=Beats+Solo+4' },
  { i: 'beats-studio-wmt', t: 'Beats Studio Pro Wireless Headphones', s: 'Walmart', c: 'Headphones', p: 99, w: 299, v: 'NEW LOW', y: '$200 off; Target lists the same headphones at $139.99.', src: 'TradingView / Benzinga', u: 'https://www.walmart.com/search?q=Beats+Studio+Pro' },
  { i: 'beats-studio-tgt', t: 'Beats Studio Pro Wireless Headphones (Matte Pink)', s: 'Target', c: 'Headphones', p: 139.99, w: 349.99, v: 'STRONG', y: 'Real $210 cut, but Walmart has the same model for $99.', src: 'FINCHANNEL', u: 'https://www.target.com/s?searchTerm=Beats+Studio+Pro' },
  { i: 'sony-xm5', t: 'Sony WH-1000XM5 Noise Canceling Headphones', s: 'Best Buy', c: 'Headphones', p: 169.99, w: 398, v: 'STRONG', y: '$228 off Sony’s last-gen flagship ANC headphones.', src: 'TradingView / Benzinga', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5' },
  { i: 'bose-qc', t: 'Bose QuietComfort Headphones', s: 'Target', c: 'Headphones', p: 169.99, w: 359.99, v: 'STRONG', y: 'More than half off Bose ANC headphones.', src: 'TradingView / Benzinga', u: 'https://www.target.com/s?searchTerm=Bose+QuietComfort+headphones' },
  { i: 'sony-xm6', t: 'Sony WH-1000XM6 Noise Canceling Headphones', s: 'Amazon', c: 'Headphones', p: 348, w: 459.99, v: 'NEW LOW', y: 'Lowest ever on Sony’s best ANC headphones; $30 under Prime Day.', src: 'Product Bible', u: 'https://www.amazon.com/s?k=Sony+WH-1000XM6' },
  { i: 'momentum4', t: 'Sennheiser MOMENTUM 4 Wireless ANC Headphones', s: 'Best Buy', c: 'Headphones', p: 180, w: 300, v: 'STRONG', y: '$120 off a well-reviewed ANC pair.', src: '9to5Toys', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sennheiser+MOMENTUM+4' },
  { i: 'sonos-arc-ultra', t: 'Sonos Arc Ultra Soundbar Bundle', s: 'Costco', c: 'Headphones', p: 849.99, w: 1099.99, v: 'STRONG', y: '$250 off Sonos’ flagship soundbar; needs a Costco membership.', src: 'BeeBulletin / Costco', u: 'https://www.costco.com/CatalogSearch?dept=All&keyword=Sonos+Arc+Ultra' },
  // ---- Gaming ----
  { i: 'switch2-wmt', t: 'Nintendo Switch 2 + Mario Kart World Bundle', s: 'Walmart', c: 'Gaming', p: 499, w: 549.99, v: 'FAIR', y: 'The only console price cut of the season, but only $50 off and the same at Best Buy.', src: 'The Shortcut', u: 'https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle' },
  { i: 'switch2-bb', t: 'Nintendo Switch 2 + Mario Kart World Bundle', s: 'Best Buy', c: 'Gaming', p: 499, w: 549.99, v: 'FAIR', y: 'The only console price cut of the season, but only $50 off and the same at Walmart.', src: 'MacRumors', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+bundle' },
  { i: 'switch2-tgt', t: 'Nintendo Switch 2 + Mario Kart World Bundle', s: 'Target', c: 'Gaming', p: 499.99, w: 549.99, v: 'FAIR', y: 'Same bundle, a dollar dearer than Walmart and Best Buy.', src: 'FINCHANNEL', u: 'https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle' },
  { i: 'dualsense-edge', t: 'PlayStation DualSense Edge Wireless Controller', s: 'Amazon', c: 'Gaming', p: 169, w: 199.99, v: 'FAIR', y: 'A real cut on Sony’s pro controller, but only $31 off.', src: 'The Shortcut', u: 'https://www.amazon.com/s?k=PlayStation+DualSense+Edge' },
  { i: 'dk-bananza', t: 'Donkey Kong Bananza (Switch 2)', s: 'Best Buy', c: 'Gaming', p: 49, w: 70, v: 'STRONG', y: '$21 off a first-party Switch 2 game, which rarely drops.', src: '9to5Toys', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Donkey+Kong+Bananza' },
  // ---- Tablets & wearables ----
  { i: 'ipad-a16', t: 'Apple iPad 11-inch (A16, 128GB)', s: 'Target', c: 'Tablets & Wearables', p: 379.99, w: 449.99, v: 'FAIR', y: '$70 off the base iPad; a decent price, not a record.', src: 'The Shortcut', u: 'https://www.target.com/s?searchTerm=Apple+iPad+A16' },
  { i: 'watch-s12', t: 'Apple Watch Series 12 (42mm GPS)', s: 'Amazon', c: 'Tablets & Wearables', p: 299, w: 399, v: 'NEW LOW', y: 'Best price to date on the newest flagship watch; $100 off.', src: 'CNN Underscored', u: 'https://www.amazon.com/s?k=Apple+Watch+Series+12' },
  { i: 'watch-se3', t: 'Apple Watch SE 3 (GPS, 40mm)', s: 'Walmart', c: 'Tablets & Wearables', p: 179, w: 249, v: 'STRONG', y: '$70 off the new budget Apple Watch.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Apple+Watch+SE+3' },
  { i: 'watch-s11', t: 'Apple Watch Series 11 (GPS, 46mm)', s: 'Walmart', c: 'Tablets & Wearables', p: 329, w: 429, v: 'FAIR', y: '$100 off last year’s watch; the Series 12 is $30 less at Amazon.', src: 'ComicBook / Walmart', u: 'https://www.walmart.com/search?q=Apple+Watch+Series+11' },
  { i: 'kindle-pw-amz', t: 'Amazon Kindle Paperwhite (16GB)', s: 'Amazon', c: 'Tablets & Wearables', p: 129.99, w: 199.99, v: 'STRONG', y: '$70 off the Paperwhite; Target has it at the same price.', src: 'FINCHANNEL', u: 'https://www.amazon.com/s?k=Kindle+Paperwhite' },
  { i: 'kindle-pw-tgt', t: 'Amazon Kindle Paperwhite (16GB)', s: 'Target', c: 'Tablets & Wearables', p: 129.99, w: 199.99, v: 'STRONG', y: '$70 off the Paperwhite; Amazon has it at the same price.', src: 'TradingView / Benzinga', u: 'https://www.target.com/s?searchTerm=Kindle+Paperwhite' },
  { i: 'kindle-colorsoft', t: 'Amazon Kindle Colorsoft (2024)', s: 'Amazon', c: 'Tablets & Wearables', p: 169.99, w: 289.99, v: 'NEW LOW', y: '$120 off the color Kindle; the roundup calls it a record low.', src: 'FINCHANNEL', u: 'https://www.amazon.com/s?k=Kindle+Colorsoft' },
  { i: 'galaxy-s26u', t: 'Samsung Galaxy S26 Ultra 256GB', s: 'Amazon', c: 'Tablets & Wearables', p: 949.99, w: 1399.99, v: 'STRONG', y: '$450 off Samsung’s newest Ultra phone.', src: 'The Shortcut', u: 'https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra' },
  // ---- Smart home ----
  { i: 'fire-stick-4k', t: 'Amazon Fire TV Stick 4K', s: 'Amazon', c: 'Smart Home', p: 19.99, w: 59.99, v: 'NEW LOW', y: 'Two-thirds off; the cheapest Fire TV Stick of the sale.', src: 'The Shortcut', u: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K' },
  { i: 'blink-2k', t: 'Blink 2K+ Indoor Camera', s: 'Amazon', c: 'Smart Home', p: 16, w: 40, v: 'STRONG', y: '60% off a 2K indoor camera; $24 saved.', src: 'Apex News / Amazon', u: 'https://www.amazon.com/s?k=Blink+2K+Indoor+Camera' },
  { i: 'google-home', t: 'Google Home Speaker (2026)', s: 'Best Buy', c: 'Smart Home', p: 80, w: 100, v: 'FAIR', y: 'All-time low, but only $20 off.', src: '9to5Toys', u: 'https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker+2026' },
  // ---- Kitchen ----
  { i: 'ninja-flip', t: 'Ninja Flip Air Fryer', s: 'Amazon', c: 'Kitchen', p: 150, w: 250, v: 'STRONG', y: '$100 off the air fryer the roundups keep naming best kitchen deal.', src: 'Apex News / Amazon', u: 'https://www.amazon.com/s?k=Ninja+Flip+Air+Fryer' },
  { i: 'ninja-slushi', t: 'Ninja SLUSHi 96 oz Frozen Drink Machine', s: 'Walmart', c: 'Kitchen', p: 169, w: 319, v: 'NEW LOW', y: '$150 off the viral frozen-drink machine; cheapest of the weekend.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Ninja+SLUSHi+frozen+drink+machine' },
  { i: 'keurig-duo', t: 'Keurig K-Duo Essentials Hot & Iced Coffee Maker', s: 'Walmart', c: 'Kitchen', p: 79, w: 139, v: 'STRONG', y: '$60 off a hot-and-iced brewer.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Keurig+K-Duo+Essentials' },
  { i: 'keurig-express', t: 'Keurig K-Express Essentials Single Serve Coffee Maker', s: 'Walmart', c: 'Kitchen', p: 35, w: 68.99, v: 'STRONG', y: 'Half price on a single-serve brewer; $35 is hard to beat.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Keurig+K-Express+Essentials' },
  { i: 'drew-cookware', t: 'Beautiful by Drew Barrymore 23-Piece Cookware Set', s: 'Walmart', c: 'Kitchen', p: 99, w: 239, v: 'STRONG', y: '$140 off a 23-piece set; under $100 for the whole kitchen.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Beautiful+Drew+Barrymore+cookware+set' },
  { i: 'ninja-luxe', t: 'Ninja Luxe AutoBarista Pro Espresso Machine', s: 'Costco', c: 'Kitchen', p: 659.99, w: 819.99, v: 'FAIR', y: '$160 off, but still a $660 espresso machine; members only.', src: 'BeeBulletin / Costco', u: 'https://www.costco.com/CatalogSearch?dept=All&keyword=Ninja+Luxe+AutoBarista+Pro' },
  // ---- Vacuums ----
  { i: 'dyson-v9-tgt', t: 'Dyson V9 Motorbar Cordless Stick Vacuum', s: 'Target', c: 'Vacuums', p: 269.99, w: 599.99, v: 'NEW LOW', y: '55% off; matches the lowest price ever, a cent under Amazon.', src: 'FINCHANNEL', u: 'https://www.target.com/s?searchTerm=Dyson+V9+Motorbar' },
  { i: 'dyson-v9-amz', t: 'Dyson V9 Motorbar Cordless Stick Vacuum', s: 'Amazon', c: 'Vacuums', p: 270, w: 599.99, v: 'NEW LOW', y: '55% off; matches the lowest price ever, a cent over Target.', src: 'CNN Underscored', u: 'https://www.amazon.com/s?k=Dyson+V9+Motorbar' },
  { i: 'dyson-airwrap', t: 'Dyson Airwrap I.D. Multi-Styler', s: 'Amazon', c: 'Vacuums', p: 499, w: 650, v: 'STRONG', y: '$151 off the hardest-to-discount beauty tool; lowest of the year.', src: 'Medium / Rizzo', u: 'https://www.amazon.com/s?k=Dyson+Airwrap+I.D.' },
  { i: 'shark-stratos-amz', t: 'Shark Stratos Upright Vacuum', s: 'Amazon', c: 'Vacuums', p: 265, w: 530, v: 'STRONG', y: 'Half price on Shark’s top upright; Kohl’s has it a dollar less.', src: 'Apex News / Amazon', u: 'https://www.amazon.com/s?k=Shark+Stratos+Upright+Vacuum' },
  { i: 'shark-stratos-kohls', t: 'Shark Stratos Upright Vacuum', s: "Kohl's", c: 'Vacuums', p: 264.99, w: 529.99, v: 'STRONG', y: 'Half price on Shark’s top upright; a dollar under Amazon.', src: 'Kohl’s Black Friday guide', u: 'https://www.kohls.com/search.jsp?search=Shark+Stratos+Upright+Vacuum' },
  { i: 'shark-liftaway', t: 'Shark Detect Lift-Away ADV Upright Vacuum', s: 'Walmart', c: 'Vacuums', p: 144, w: 379.99, v: 'NEW LOW', y: '62% off; the deepest vacuum cut in the finder.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Shark+Detect+Lift-Away+ADV' },
  { i: 'dyson-v12', t: 'Dyson V12 Detect Slim Cordless Vacuum', s: 'Walmart', c: 'Vacuums', p: 429.99, w: 729.99, v: 'STRONG', y: '$300 off the slim Detect model.', src: 'ComicBook / Walmart', u: 'https://www.walmart.com/search?q=Dyson+V12+Detect+Slim' },
  { i: 'bissell-spinwave', t: 'BISSELL SpinWave SmartSteam Mop', s: 'Walmart', c: 'Vacuums', p: 68, w: 145.99, v: 'STRONG', y: 'More than half off a steam mop.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=BISSELL+SpinWave+SmartSteam' },
  // ---- Toys ----
  { i: 'lego-sw', t: 'LEGO Star Wars Attack of the Clones Set', s: 'Walmart', c: 'Toys', p: 35, w: 69.99, v: 'STRONG', y: 'Half price on a Star Wars LEGO set.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=LEGO+Star+Wars+Attack+of+the+Clones' },
  { i: 'lego-daisies', t: 'LEGO Botanicals Daisies Toy', s: 'Amazon', c: 'Toys', p: 10, w: 15, v: 'FAIR', y: 'A record-low price, but only $5 off a $15 set.', src: 'Apex News / Amazon', u: 'https://www.amazon.com/s?k=LEGO+Botanicals+Daisies' },
  { i: 'nex-playground', t: 'Nex Playground Interactive Game System', s: 'Walmart', c: 'Toys', p: 209, w: 299, v: 'STRONG', y: '$90 off the active-play console.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Nex+Playground' },
  { i: 'picasso-tiles', t: 'PICASSO TILES 101-Piece Magnetic Tiles Set', s: 'Walmart', c: 'Toys', p: 24.99, w: 39.99, v: 'STRONG', y: '$15 off a 101-piece magnetic tile set.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=PICASSO+TILES+magnetic+tiles+101' },
  // ---- PC parts ----
  { i: 'ssd9100-amz', t: 'Samsung 9100 Pro 2TB PCIe 5.0 SSD', s: 'Amazon', c: 'PC Parts', p: 349.99, w: 679.97, v: 'NEW LOW', y: 'Lowest price on the fastest consumer SSD; $50 under Newegg.', src: 'TradingView / Benzinga', u: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD' },
  { i: 'ssd9100-newegg', t: 'Samsung 9100 Pro 2TB PCIe 5.0 SSD', s: 'Newegg', c: 'PC Parts', p: 400, w: 680, v: 'STRONG', y: '$280 off, but Amazon has the same drive for $349.99.', src: 'DealNews', u: 'https://www.newegg.com/p/pl?d=Samsung+9100+Pro+2TB+SSD' },
  { i: 'ssd9100-bh', t: 'Samsung 9100 Pro 2TB PCIe 5.0 SSD', s: 'B&H', c: 'PC Parts', p: 350, w: 680, v: 'STRONG', y: 'A dollar over Amazon for the same drive.', src: 'DealNews / B&H', u: 'https://www.bhphotovideo.com/c/search?q=Samsung+9100+Pro+2TB+SSD' },
  { i: 'z890-aorus', t: 'Gigabyte Z890 Aorus Master Motherboard', s: 'Newegg', c: 'PC Parts', p: 289.99, w: 499.99, v: 'STRONG', y: '$210 off a flagship Z890 board.', src: 'TradingView / Benzinga', u: 'https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master' },
  { i: 'omen-32x', t: 'HP OMEN 32x 31.5-inch 4K HDR 144Hz Gaming Monitor', s: 'B&H', c: 'PC Parts', p: 369, w: 849, v: 'STRONG', y: '$480 off a 4K 144Hz monitor; the biggest monitor cut at B&H.', src: 'The Digital Picture / B&H', u: 'https://www.bhphotovideo.com/c/search?q=HP+OMEN+32x+gaming+monitor' },
  { i: 'legion-pro7i', t: 'Lenovo 16-inch Legion Pro 7i Gaming Laptop', s: 'B&H', c: 'PC Parts', p: 2599, w: 3899, v: 'STRONG', y: '$1,300 off a high-end gaming laptop.', src: 'The Digital Picture / B&H', u: 'https://www.bhphotovideo.com/c/search?q=Lenovo+Legion+Pro+7i' },
  // ---- Tools ----
  { i: 'dewalt-atomic', t: 'DeWalt Atomic 20V Max 2-Tool Combo Kit (DCK225D2)', s: 'Home Depot', c: 'Tools', p: 149, w: 249, v: 'STRONG', y: '$100 off a drill and impact driver kit with two batteries.', src: 'PopSci', u: 'https://www.homedepot.com/s/DeWalt+Atomic+20V+Max+2-Tool+Combo+Kit' },
  { i: 'milwaukee-m18', t: 'Milwaukee M18 Brushless 1/2-inch Drill/Driver Kit', s: 'Home Depot', c: 'Tools', p: 99, w: 199, v: 'STRONG', y: 'Half price on a brushless M18 drill kit with battery and bag.', src: 'PopSci', u: 'https://www.homedepot.com/s/Milwaukee+M18+Brushless+Drill+Driver+Kit' },
  { i: 'kobalt-24v', t: 'Kobalt 24V Max Brushless Drill & Impact Driver Combo Kit', s: "Lowe's", c: 'Tools', p: 79, w: 149, v: 'STRONG', y: 'Two brushless tools for $79; the cheapest drill kit in the finder.', src: 'PopSci', u: 'https://www.lowes.com/search?searchTerm=Kobalt+24V+Max+Brushless+Combo+Kit' },
  { i: 'dewalt-dws780-lowes', t: 'DeWalt 12-inch Double-Bevel Sliding Compound Miter Saw (DWS780)', s: "Lowe's", c: 'Tools', p: 399, w: 649, v: 'STRONG', y: '$250 off; Home Depot has the same saw for $449.', src: 'PopSci', u: 'https://www.lowes.com/search?searchTerm=DeWalt+DWS780+miter+saw' },
  { i: 'dewalt-dws780-hd', t: 'DeWalt 12-inch Double-Bevel Sliding Compound Miter Saw (DWS780)', s: 'Home Depot', c: 'Tools', p: 449, w: 649, v: 'FAIR', y: '$200 off, but Lowe’s has the same saw for $399.', src: 'PopSci', u: 'https://www.homedepot.com/s/DeWalt+DWS780+miter+saw' },
  // ---- Fashion & beauty ----
  { i: 'crocs-ebay', t: 'Crocs Classic Confetti Clogs (Adult)', s: 'eBay', c: 'Fashion & Beauty', p: 22, w: 54.99, v: 'STRONG', y: '60% off from the official Crocs storefront on eBay.', src: 'FINCHANNEL', u: 'https://www.ebay.com/sch/i.html?_nkw=Crocs+Classic+Confetti+clogs' },
  { i: 'crocs-slippers', t: 'Crocs Classic Cozzzy Slippers', s: 'Walmart', c: 'Fashion & Beauty', p: 25, w: 49.99, v: 'STRONG', y: 'Half price on cozy slippers.', src: 'Walmart Black Friday guide', u: 'https://www.walmart.com/search?q=Crocs+Classic+Cozzzy+slippers' },
  { i: 'bedsure-blanket', t: 'Bedsure Heated Electric Blanket', s: 'Amazon', c: 'Fashion & Beauty', p: 35, w: 69, v: 'STRONG', y: 'Half price on a heated blanket for winter.', src: 'Apex News / Amazon', u: 'https://www.amazon.com/s?k=Bedsure+Heated+Electric+Blanket' },
  { i: 'cuisinart-coffee', t: 'Cuisinart Combination Coffee Maker', s: "Kohl's", c: 'Fashion & Beauty', p: 99.99, w: 199.99, v: 'STRONG', y: 'Half price on a Cuisinart coffee maker at Kohl’s.', src: 'Kohl’s Black Friday guide', u: 'https://www.kohls.com/search.jsp?search=Cuisinart+combination+coffee+maker' },
];

// Same product, priced at two or more stores. The compare page lists each
// store's price side by side so the cheapest is obvious.
export const COMPARES = [
  { slug: 'airpods-pro-3', name: 'Apple AirPods Pro 3', ids: ['app3-amz', 'app3-wmt', 'app3-bb', 'app3-tgt'] },
  { slug: 'lg-c6-oled-65', name: 'LG 65-inch C6 OLED evo TV', ids: ['lg-c6-65-amz', 'lg-c6-65-bb'] },
  { slug: 'samsung-9100-pro-2tb', name: 'Samsung 9100 Pro 2TB SSD', ids: ['ssd9100-amz', 'ssd9100-bh', 'ssd9100-newegg'] },
  { slug: 'dyson-v9-motorbar', name: 'Dyson V9 Motorbar Cordless Vacuum', ids: ['dyson-v9-tgt', 'dyson-v9-amz'] },
  { slug: 'shark-stratos', name: 'Shark Stratos Upright Vacuum', ids: ['shark-stratos-kohls', 'shark-stratos-amz'] },
  { slug: 'macbook-air-13-m5', name: 'Apple MacBook Air 13-inch (M5)', ids: ['mba13-m5-amz', 'mba13-m5-bb'] },
  { slug: 'switch-2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', ids: ['switch2-wmt', 'switch2-bb', 'switch2-tgt'] },
  { slug: 'macbook-neo', name: 'Apple MacBook Neo', ids: ['macbook-neo-amz', 'macbook-neo-tgt'] },
  { slug: 'dewalt-dws780', name: 'DeWalt DWS780 12-inch Miter Saw', ids: ['dewalt-dws780-lowes', 'dewalt-dws780-hd'] },
  { slug: 'beats-studio-pro', name: 'Beats Studio Pro Headphones', ids: ['beats-studio-wmt', 'beats-studio-tgt'] },
  { slug: 'kindle-paperwhite', name: 'Amazon Kindle Paperwhite', ids: ['kindle-pw-amz', 'kindle-pw-tgt'] },
  { slug: 'macbook-air-15-m5', name: 'Apple MacBook Air 15-inch (M5)', ids: ['mba15-m5-amz', 'mba15-m5-bh'] },
];

// Listings we checked and did NOT list as deals, with the reason.
export const REJECTED = [
  { t: 'HP OmniBook X Flip 14 2-in-1', s: 'Best Buy', p: 799.99, w: 1599.99, r: 'The $1,599.99 "was" price is HP’s inflated MSRP, not a real street price. This class of laptop normally sells near $800, so the 50% off claim is mostly made up.', src: 'Product Bible' },
  { t: 'Lenovo IdeaPad 5i 2-in-1 14-inch (Gen 11)', s: 'Lenovo', p: 749.99, w: 1299.99, r: 'Lenovo’s "Est. Value" of $1,299.99 is an inflated reference price, not a list price. The saving looks big only because the reference is.', src: 'Product Bible' },
  { t: 'Bose SoundLink Max SE Portable Speaker', s: 'Best Buy', p: 229, w: 120, r: 'The listed sale price ($229) is higher than its own stated regular price ($120). That is not a discount at all.', src: '9to5Toys' },
];

export const STORES = [...new Set(DEALS.map((d) => d.s))];
export const CATEGORIES = [...new Set(DEALS.map((d) => d.c))];
