export const categories = [
  { id: 'electronics', name: 'Electronics', icon: 'FiCpu', gradient: 'from-purple-600 to-blue-500' },
  { id: 'fashion', name: 'Fashion', icon: 'FiScissors', gradient: 'from-pink-600 to-purple-500' },
  { id: 'home', name: 'Home', icon: 'FiHome', gradient: 'from-cyan-500 to-blue-600' },
  { id: 'gaming', name: 'Gaming', icon: 'FiCpu', gradient: 'from-indigo-600 to-purple-600' },
  { id: 'books', name: 'Books', icon: 'FiBook', gradient: 'from-blue-600 to-cyan-500' },
  { id: 'beauty', name: 'Beauty', icon: 'FiFeather', gradient: 'from-fuchsia-600 to-pink-500' },
  { id: 'sports', name: 'Sports', icon: 'FiActivity', gradient: 'from-emerald-500 to-cyan-600' },
  { id: 'accessories', name: 'Accessories', icon: 'FiWatch', gradient: 'from-violet-600 to-indigo-500' },
]

const img = (seed, w = 600, h = 600) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export const products = [
  { id: 1, name: 'AeroPulse Wireless Earbuds Pro', category: 'electronics', price: 129.99, oldPrice: 179.99, rating: 4.7, reviews: 2140, discount: 28, image: img('earbuds1'), badge: 'Bestseller', description: 'Immersive spatial audio earbuds with adaptive noise cancellation and 36-hour battery life.', stock: 24 },
  { id: 2, name: 'Quantum X Mechanical Keyboard', category: 'electronics', price: 149.0, oldPrice: 199.0, rating: 4.8, reviews: 987, discount: 25, image: img('keyboard1'), badge: 'New', description: 'Hot-swappable mechanical keyboard with per-key RGB and aircraft-grade aluminum frame.', stock: 12 },
  { id: 3, name: 'NovaVision 4K Ultra Monitor', category: 'electronics', price: 389.0, oldPrice: 529.0, rating: 4.6, reviews: 543, discount: 26, image: img('monitor1'), badge: 'Deal', description: '32-inch 4K HDR monitor with 165Hz refresh rate and near-zero latency.', stock: 8 },
  { id: 4, name: 'Helios Smartwatch Series 9', category: 'accessories', price: 249.99, oldPrice: 299.99, rating: 4.5, reviews: 1654, discount: 17, image: img('watch1'), badge: 'Trending', description: 'Titanium smartwatch with biometric sensors and always-on holographic display.', stock: 30 },
  { id: 5, name: 'Drift Oversized Hoodie', category: 'fashion', price: 59.99, oldPrice: 89.99, rating: 4.4, reviews: 320, discount: 33, image: img('hoodie1'), badge: null, description: 'Premium heavyweight cotton hoodie with reflective stitched detailing.', stock: 60 },
  { id: 6, name: 'Cascade Minimalist Sneakers', category: 'fashion', price: 89.0, oldPrice: 120.0, rating: 4.6, reviews: 812, discount: 26, image: img('sneakers1'), badge: 'Hot', description: 'Lightweight knit sneakers engineered for all-day comfort and street style.', stock: 45 },
  { id: 7, name: 'Orbit Smart Diffuser Lamp', category: 'home', price: 44.5, oldPrice: 60.0, rating: 4.3, reviews: 210, discount: 26, image: img('lamp1'), badge: null, description: 'Ambient smart lamp with app-controlled color temperature and aroma diffusion.', stock: 40 },
  { id: 8, name: 'Nimbus Memory Foam Pillow Set', category: 'home', price: 39.99, oldPrice: 54.99, rating: 4.7, reviews: 675, discount: 27, image: img('pillow1'), badge: 'Bestseller', description: 'Cooling gel-infused memory foam pillows for premium sleep support.', stock: 70 },
  { id: 9, name: 'Vortex Pro Gaming Mouse', category: 'gaming', price: 69.99, oldPrice: 99.99, rating: 4.8, reviews: 1420, discount: 30, image: img('mouse1'), badge: 'New', description: '26,000 DPI optical sensor with ultra-lightweight honeycomb shell.', stock: 55 },
  { id: 10, name: 'Specter RGB Gaming Chair', category: 'gaming', price: 299.0, oldPrice: 399.0, rating: 4.5, reviews: 389, discount: 25, image: img('chair1'), badge: 'Deal', description: 'Ergonomic racing-style chair with adjustable lumbar support and RGB lighting.', stock: 15 },
  { id: 11, name: 'The Algorithmic Mind', category: 'books', price: 24.99, oldPrice: 32.0, rating: 4.9, reviews: 220, discount: 22, image: img('book1'), badge: null, description: 'A deep dive into the future of computational thinking and AI systems.', stock: 90 },
  { id: 12, name: 'Neon Horizons: Design Futures', category: 'books', price: 29.99, oldPrice: 39.99, rating: 4.6, reviews: 130, discount: 25, image: img('book2'), badge: 'New', description: 'A curated visual anthology of futuristic product design and UI aesthetics.', stock: 65 },
  { id: 13, name: 'Lumina Glow Serum', category: 'beauty', price: 34.99, oldPrice: 49.99, rating: 4.5, reviews: 900, discount: 30, image: img('beauty1'), badge: 'Bestseller', description: 'Vitamin C brightening serum with hyaluronic acid for radiant skin.', stock: 100 },
  { id: 14, name: 'Prism Holographic Palette', category: 'beauty', price: 27.5, oldPrice: 35.0, rating: 4.4, reviews: 410, discount: 21, image: img('beauty2'), badge: null, description: 'Multi-chrome eyeshadow palette with 12 futuristic shimmer tones.', stock: 80 },
  { id: 15, name: 'Momentum Smart Yoga Mat', category: 'sports', price: 54.99, oldPrice: 74.99, rating: 4.6, reviews: 300, discount: 27, image: img('sports1'), badge: 'Trending', description: 'Pressure-sensing mat that syncs with an app to correct your form in real time.', stock: 35 },
  { id: 16, name: 'Apex Carbon Water Bottle', category: 'sports', price: 32.0, oldPrice: 42.0, rating: 4.3, reviews: 150, discount: 24, image: img('sports2'), badge: null, description: 'Insulated carbon-fiber bottle keeping drinks cold for 24 hours.', stock: 120 },
  { id: 17, name: 'Halo Titanium Sunglasses', category: 'accessories', price: 119.0, oldPrice: 159.0, rating: 4.7, reviews: 260, discount: 25, image: img('sun1'), badge: 'Hot', description: 'Polarized titanium-frame sunglasses with adaptive photochromic lenses.', stock: 50 },
  { id: 18, name: 'Pulse Leather Backpack', category: 'accessories', price: 99.99, oldPrice: 139.99, rating: 4.5, reviews: 340, discount: 29, image: img('bag1'), badge: null, description: 'Water-resistant vegan leather backpack with built-in USB charging port.', stock: 40 },
  { id: 19, name: 'Fusion Smart Blender', category: 'home', price: 89.0, oldPrice: 129.0, rating: 4.4, reviews: 210, discount: 31, image: img('blender1'), badge: 'Deal', description: 'App-connected blender with pre-programmed smoothie and soup cycles.', stock: 28 },
  { id: 20, name: 'Aria Noise-Cancelling Headset', category: 'electronics', price: 199.0, oldPrice: 259.0, rating: 4.8, reviews: 760, discount: 23, image: img('headset1'), badge: 'Bestseller', description: 'Studio-grade over-ear headphones with adaptive ANC and 40-hour battery.', stock: 20 },
]

export const reviews = [
  { id: 1, name: 'Ava Thompson', avatar: 'https://i.pravatar.cc/100?img=47', rating: 5, text: 'The interface feels like it was pulled straight out of 2030. Delivery was lightning fast too.', product: 'AeroPulse Wireless Earbuds Pro' },
  { id: 2, name: 'Marcus Lee', avatar: 'https://i.pravatar.cc/100?img=12', rating: 5, text: 'Build quality on the keyboard is incredible. Feels premium in every way.', product: 'Quantum X Mechanical Keyboard' },
  { id: 3, name: 'Sofia Martinez', avatar: 'https://i.pravatar.cc/100?img=32', rating: 4, text: 'Loved the monitor colors, setup was effortless. Shipping box even looked futuristic.', product: 'NovaVision 4K Ultra Monitor' },
  { id: 4, name: 'Ethan Walker', avatar: 'https://i.pravatar.cc/100?img=15', rating: 5, text: 'My smartwatch battery genuinely lasts as advertised. Super happy with this purchase.', product: 'Helios Smartwatch Series 9' },
  { id: 5, name: 'Priya Nair', avatar: 'https://i.pravatar.cc/100?img=5', rating: 5, text: 'The whole shopping experience felt premium — smooth animations, easy checkout.', product: 'Lumina Glow Serum' },
]

export const brands = [
  { name: 'Apple', icon: 'SiApple' },
  { name: 'Samsung', icon: 'SiSamsung' },
  { name: 'Sony', icon: 'SiSony' },
  { name: 'Dell', icon: 'SiDell' },
  { name: 'HP', icon: 'SiHp' },
  { name: 'Nike', icon: 'SiNike' },
  { name: 'Adidas', icon: 'SiAdidas' },
]
