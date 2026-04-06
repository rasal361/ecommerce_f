const products = [
  {
    id: 1,
    title: "Minimalist Leather Watch",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    category: "Accessories",
    rating: 4.8,
    reviews: 124,
    description: "A timeless piece crafted from genuine Italian leather with a clean, uncluttered dial. Water-resistant up to 50m, featuring a Swiss quartz movement for precision timekeeping. The slim 8mm profile makes it perfect for both casual and formal occasions.",
    tags: ["watch", "leather", "minimalist", "accessories"]
  },
  {
    id: 2,
    title: "Wireless Noise-Cancelling Headphones",
    price: 299.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    category: "Electronics",
    rating: 4.9,
    reviews: 356,
    description: "Premium over-ear headphones with industry-leading active noise cancellation. 30-hour battery life, foldable design, and touch controls. Includes a carrying case and USB-C charging cable. Compatible with all Bluetooth 5.0 devices.",
    tags: ["headphones", "wireless", "audio", "electronics"]
  },
  {
    id: 3,
    title: "Ceramic Pour-Over Coffee Set",
    price: 64.50,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    category: "Home & Kitchen",
    rating: 4.7,
    reviews: 89,
    description: "Handcrafted ceramic pour-over dripper with matching carafe and two mugs. The matte glaze finish is both elegant and functional. Dishwasher safe, holds up to 600ml. A thoughtful gift for any coffee enthusiast.",
    tags: ["coffee", "ceramic", "kitchen", "home"]
  },
  {
    id: 4,
    title: "Merino Wool Crew Sweater",
    price: 128.00,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
    category: "Clothing",
    rating: 4.6,
    reviews: 203,
    description: "Ultra-soft 100% merino wool sweater with a classic crew neck. Temperature-regulating properties keep you comfortable year-round. Available in 8 colors, true-to-size fit. Hand wash or dry clean recommended.",
    tags: ["sweater", "wool", "clothing", "fashion"]
  },
  {
    id: 5,
    title: "Portable Mechanical Keyboard",
    price: 149.95,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
    category: "Electronics",
    rating: 4.8,
    reviews: 178,
    description: "Compact 65% layout mechanical keyboard with hot-swappable switches. Aluminum case with PBT keycaps and per-key RGB lighting. Connects via USB-C or Bluetooth 5.0. Compatible with Windows, macOS, iOS, and Android.",
    tags: ["keyboard", "mechanical", "tech", "electronics"]
  },
  {
    id: 6,
    title: "Linen Throw Pillow Set",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1588189996937-b12bd0c0e10f?w=600&q=80",
    category: "Home & Kitchen",
    rating: 4.5,
    reviews: 67,
    description: "Set of two stonewashed linen throw pillows with removable covers. The natural texture adds warmth and character to any space. Zipper closure, machine washable covers. Insert included.",
    tags: ["pillow", "linen", "home", "decor"]
  },
  {
    id: 7,
    title: "Titanium Sunglasses",
    price: 215.00,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    category: "Accessories",
    rating: 4.7,
    reviews: 112,
    description: "Lightweight titanium frame sunglasses with polarized UV400 lenses. Weighing just 18g, you'll barely notice you're wearing them. Comes with a hard-shell case and cleaning cloth. Spring hinges for a comfortable, secure fit.",
    tags: ["sunglasses", "titanium", "accessories", "eyewear"]
  },
  {
    id: 8,
    title: "Leather Card Wallet",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
    category: "Accessories",
    rating: 4.6,
    reviews: 291,
    description: "Slim front-pocket wallet crafted from full-grain vegetable-tanned leather. Holds 4–8 cards and has a central slot for cash. Gets better with age, developing a unique patina. RFID blocking protection included.",
    tags: ["wallet", "leather", "accessories", "slim"]
  },
  {
    id: 9,
    title: "Bamboo Desk Organizer",
    price: 38.00,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
    category: "Home & Kitchen",
    rating: 4.4,
    reviews: 54,
    description: "Sustainably sourced bamboo desk organizer with 6 compartments. Keep your workspace tidy with dedicated slots for pens, notebooks, cables, and more. Natural finish complements any desk aesthetic.",
    tags: ["organizer", "bamboo", "desk", "home"]
  },
  {
    id: 10,
    title: "Running Sneakers",
    price: 135.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    category: "Clothing",
    rating: 4.8,
    reviews: 445,
    description: "Lightweight performance running shoes with responsive foam midsole. Breathable mesh upper with reflective accents for low-light visibility. Available in sizes 6–13. Drop: 8mm, weight: 255g.",
    tags: ["shoes", "running", "sneakers", "clothing"]
  },
  {
    id: 11,
    title: "Smart Fitness Tracker",
    price: 89.00,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80",
    category: "Electronics",
    rating: 4.5,
    reviews: 523,
    description: "Advanced fitness tracker with heart rate monitoring, sleep tracking, and GPS. 7-day battery life, 5ATM water resistance. Compatible with iOS and Android. Includes interchangeable bands in 3 colors.",
    tags: ["fitness", "tracker", "health", "electronics"]
  },
  {
    id: 12,
    title: "Scented Soy Candle",
    price: 28.00,
    image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&q=80",
    category: "Home & Kitchen",
    rating: 4.9,
    reviews: 167,
    description: "Hand-poured 100% soy wax candle with a cotton wick. Notes of cedarwood, vanilla, and sandalwood. Burns cleanly for up to 50 hours. Packaged in a reusable glass vessel with a lid.",
    tags: ["candle", "soy", "home", "scent"]
  },
  {
    id: 13,
    title: "Canvas Tote Bag",
    price: 32.50,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80",
    category: "Accessories",
    rating: 4.3,
    reviews: 88,
    description: "Heavy-duty 18oz organic cotton canvas tote. Reinforced stitching at all stress points. Interior zip pocket and key clip. Fits a 15\" laptop and all your daily essentials. Machine washable.",
    tags: ["tote", "canvas", "bag", "accessories"]
  },
  {
    id: 14,
    title: "Architect's Desk Lamp",
    price: 119.00,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    category: "Home & Kitchen",
    rating: 4.7,
    reviews: 73,
    description: "Adjustable LED desk lamp with 5 color temperatures and 10 brightness levels. USB-A charging port on the base. Memory function remembers your last setting. Flicker-free, eye-care certification.",
    tags: ["lamp", "desk", "lighting", "home"]
  },
  {
    id: 15,
    title: "Cashmere Beanie",
    price: 58.00,
    image: "https://images.unsplash.com/photo-1510148836600-0da5b0f7bb8c?w=600&q=80",
    category: "Clothing",
    rating: 4.7,
    reviews: 142,
    description: "Luxuriously soft 100% Grade-A cashmere beanie. Double-layer construction keeps you warm without bulk. One size fits most, available in 10 classic colors. Dry clean only.",
    tags: ["beanie", "cashmere", "clothing", "winter"]
  },
  {
    id: 16,
    title: "Portable Bluetooth Speaker",
    price: 79.95,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    category: "Electronics",
    rating: 4.6,
    reviews: 389,
    description: "360° immersive sound in a compact, waterproof (IPX7) design. 24-hour playtime, built-in microphone for calls. Pairs with two devices simultaneously. Comes with a carabiner clip for adventure-ready portability.",
    tags: ["speaker", "bluetooth", "audio", "electronics"]
  }
];

export const categories = [...new Set(products.map(p => p.category))];

export default products;
