import './index.css'
import './App.css'
import pahadiKiltuLogo from './assets/pahadikiltu-logo.png'
import { getAvailabilityBadge } from './product-stock.js'
import { downloadOrdersCsv, summarizeOrderSales } from './order-report.js'
import { findKinnauriRajmaProduct } from './catalog-products.js'

const productCategories = [
  {
    slug: 'fresh-fruits', name: 'Fresh Fruits', description: 'Handpicked seasonal fruits packed with natural sweetness and nutrients.', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1200&q=80', items: [
      ['Apple', '₹180/kg', 'Crisp and juicy apples rich in fiber and antioxidants.', 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=80'],
      ['Cherry', '₹520/kg', 'Sweet-tart cherries ideal for snacking and desserts.', 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1200&q=80'],
      ['Plum', '₹220/kg', 'Fresh plums with vibrant taste and natural vitamins.', 'https://images.unsplash.com/photo-1596363505729-4190a9506133?auto=format&fit=crop&w=1200&q=80'],
      ['Pear', '₹210/kg', 'Soft and refreshing pears with a delicate sweet flavor.', 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=1200&q=80'],
    ],
  },
  {
    slug: 'dried-fruits', name: 'Dry Fruits and Nuts', description: 'Sun-dried Himalayan goodness with concentrated flavor and energy.', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=1200&q=80', items: [
      ['Almond', '₹890/kg', 'Premium crunchy almonds packed with healthy fats and protein.', 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=1200&q=80'],
      ['Raisin', '₹360/kg', 'Naturally sweet raisins ideal for daily snacks and desserts.', 'https://images.unsplash.com/photo-1586444248888-fb23c3fa56d8?auto=format&fit=crop&w=1200&q=80'],
      ['Cashew', '₹980/kg', 'Creamy whole cashews selected from top grade harvest.', 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1200&q=80'],
      ['Dried Apricot', '₹760/kg', 'Soft sun-dried apricots rich in minerals and natural sweetness.', 'https://images.unsplash.com/photo-1560780551-2c13d9be7a07?auto=format&fit=crop&w=1200&q=80'],
    ],
  },
  {
    slug: 'traditional-pulses', name: 'Traditional Pulses', description: 'Traditional pulses sourced for wholesome everyday meals.', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80', items: [],
  },
  {
    slug: 'traditional-oils', name: 'Traditional Oils', description: 'Traditional oils selected for everyday cooking.', image: 'https://images.unsplash.com/photo-1603048719537-8d3f4f8397d5?auto=format&fit=crop&w=1200&q=80', items: [],
  },
  {
    slug: 'local-specialities', name: 'Local Specialities', description: 'Discover local specialities from the Himalayan region.', image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=80', items: [],
  },
  {
    slug: 'traditional-foods', name: 'Traditional Foods', description: 'Explore traditional foods inspired by Himachali kitchens.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80', items: [],
  },
  {
    slug: 'pahadi-clothing', name: 'Pahadi Clothing', description: 'Discover clothing inspired by the colors and traditions of Himachal.', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80', items: [],
  },
  {
    slug: 'traditional-accessories', name: 'Traditional Accessories', description: 'Explore traditional accessories inspired by Pahadi culture.', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80', items: [],
  },
  {
    slug: 'grains', name: 'Grains', description: 'Wholesome, naturally grown grains sourced from trusted mountain farms.', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80', items: [
      ['Brown Rice', '₹120/kg', 'Nutritious whole grain rice with earthy flavor and texture.', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80'],
      ['Quinoa', '₹340/kg', 'Protein-rich super grain for salads, bowls, and healthy meals.', 'https://images.unsplash.com/photo-1515543904379-3d757afe72e1?auto=format&fit=crop&w=1200&q=80'],
      ['Oats', '₹180/kg', 'High-fiber oats for wholesome breakfast and baking recipes.', 'https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?auto=format&fit=crop&w=1200&q=80'],
      ['Barley', '₹140/kg', 'Traditional grain known for digestive and heart health support.', 'https://images.unsplash.com/photo-1631377819268-d716cd61079f?auto=format&fit=crop&w=1200&q=80'],
    ],
  },
  {
    slug: 'seeds', name: 'Seeds', description: 'Nutrient-dense seeds for daily wellness, freshness, and balanced nutrition.', image: 'https://images.unsplash.com/photo-1603048719537-8d3f4f8397d5?auto=format&fit=crop&w=1200&q=80', items: [
      ['Chia Seeds', '₹420/kg', 'Omega-3 rich seeds perfect for smoothies and puddings.', 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80'],
      ['Flax Seeds', '₹260/kg', 'Heart-friendly seeds with fiber and essential fatty acids.', 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=1200&q=80'],
      ['Sunflower Seeds', '₹300/kg', 'Light and crunchy seeds loaded with vitamin E and minerals.', 'https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=1200&q=80'],
      ['Pumpkin Seeds', '₹460/kg', 'Protein-rich green seeds ideal for salads and trail mixes.', 'https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=1200&q=80'],
    ],
  },
].map((category) => ({
  ...category,
  items: category.items.map(([name, price, info, image]) => ({
    name,
    price,
    info,
    image,
    sku: `${category.slug}-${name.toLowerCase().replaceAll(' ', '-')}`,
  })),
}))

const grainsCategory = productCategories.find((category) => category.slug === 'grains')
const pulsesCategory = productCategories.find((category) => category.slug === 'traditional-pulses')
const pulsesImage = pulsesCategory.items[0]?.image || pulsesCategory.image

const showcaseVideos = [
  { title: 'Grapes Picked by Hand', description: 'Watch ripe grapes gathered by hand among the vines.', url: 'https://videos.pexels.com/video-files/9947678/9947678-hd_1920_1080_25fps.mp4', poster: productCategories[0].items[1].image },
  { title: 'Rice Harvest Unloaded to Truck', description: 'See harvested rice transferred into a truck for the journey to market.', url: 'https://videos.pexels.com/video-files/6685751/6685751-hd_1920_1080_25fps.mp4', poster: grainsCategory.image },
  { title: 'Harvest in Motion', description: 'A moving glimpse of farm life and the work behind every harvest.', url: 'https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85' },
  { title: 'From Farm to Market', description: 'Follow fresh produce on its journey from the fields to the table.', url: 'https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85' },
]
const farmMedia = [
  { type: 'photo', label: 'Growing season', title: 'Fields through the growing season', description: 'A look across the green fields where each harvest begins.', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85', alt: 'Green agricultural fields across a mountain valley' },
  { type: 'photo', label: 'Fruit harvest', title: 'Seasonal fruit, picked fresh', description: 'Explore the colors and textures of fresh seasonal produce.', image: productCategories[0].items[0].image, alt: 'Freshly harvested apples' },
  { type: 'video', label: 'Fruit picking', title: showcaseVideos[0].title, description: showcaseVideos[0].description, video: showcaseVideos[0].url, poster: productCategories[0].items[1].image },
  { type: 'photo', label: 'Grains', title: 'From grain fields to sorting', description: 'A closer look at wholesome grains before they are prepared for market.', image: grainsCategory.image, alt: 'Golden grain field ready for harvest' },
  { type: 'photo', label: 'Sorting and packing', title: 'Careful selection before packing', description: 'Fresh produce selected and prepared for its journey to market.', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85', alt: 'Fresh produce arranged for market' },
  { type: 'video', label: 'Grains to market', title: showcaseVideos[1].title, description: showcaseVideos[1].description, video: showcaseVideos[1].url, poster: grainsCategory.image },
  { type: 'video', label: 'Harvest in motion', title: showcaseVideos[2].title, description: showcaseVideos[2].description, video: showcaseVideos[2].url, poster: showcaseVideos[2].poster },
  { type: 'video', label: 'Farm to market', title: showcaseVideos[3].title, description: showcaseVideos[3].description, video: showcaseVideos[3].url, poster: showcaseVideos[3].poster },
]
const defaultPageSections = {
  home: [{
    id: 'home-media-gallery',
    type: 'gallery',
    eyebrow: 'A little closer to nature',
    heading: 'Fresh from the hills',
    description: 'Fruit, nuts and grains in photos, mixed with four short harvest clips that play as you browse.',
    items: [
      { id: 'home-media-apples', kind: 'photo', label: 'Fresh fruit', title: 'Crisp apples, picked fresh', src: productCategories[0].items[0].image, alt: 'Fresh red apples' },
      { id: 'home-media-grapes', kind: 'video', label: 'Fruit in motion', title: showcaseVideos[0].title, description: showcaseVideos[0].description, src: showcaseVideos[0].url, poster: showcaseVideos[0].poster, alt: 'Grapes picked by hand' },
      { id: 'home-media-almonds', kind: 'photo', label: 'Nuts & dry fruits', title: 'Wholesome Himalayan almonds', src: productCategories[1].items[0].image, alt: 'Almonds ready to enjoy' },
      { id: 'home-media-harvest', kind: 'video', label: 'Harvest in motion', title: showcaseVideos[2].title, description: showcaseVideos[2].description, src: showcaseVideos[2].url, poster: showcaseVideos[2].poster, alt: 'Harvest in the fields' },
      { id: 'home-media-grains', kind: 'photo', label: 'Grains', title: 'Goodness from the grain fields', src: grainsCategory.image, alt: 'Grain field ready for harvest' },
      { id: 'home-media-rice', kind: 'video', label: 'Grains in motion', title: showcaseVideos[1].title, description: showcaseVideos[1].description, src: showcaseVideos[1].url, poster: showcaseVideos[1].poster, alt: 'Rice harvest being transported' },
      { id: 'home-media-dried-fruit', kind: 'photo', label: 'Dried fruits', title: 'Naturally sweet dried fruits', src: productCategories[1].image, alt: 'A mix of naturally dried fruit' },
      { id: 'home-media-farm-market', kind: 'video', label: 'From farm to market', title: showcaseVideos[3].title, description: showcaseVideos[3].description, src: showcaseVideos[3].url, poster: showcaseVideos[3].poster, alt: 'Fresh produce on its way to market' },
    ],
  }],
  about: [],
  story: [],
  blog: [],
  farm: [{
    id: 'farm-media-gallery',
    type: 'gallery',
    eyebrow: 'From the fields',
    heading: 'Harvest to market',
    items: farmMedia.map((item, index) => ({
      id: `farm-media-${index}`,
      kind: item.type === 'video' ? 'video' : 'photo',
      label: item.label,
      title: item.title,
      description: item.description,
      src: item.video || item.image,
      poster: item.poster || '',
      alt: item.alt || item.title,
    })),
  }],
  contact: [],
}

function policyPage(path) {
  const policies = {
    '/shipping': {
      title: 'Shipping & Delivery',
      paragraphs: [
        'The delivery charge is ₹49 per order. Delivery availability and estimated timing are confirmed for your address before an order is accepted.',
        'The PIN-code checker may show delivery as unverified when a serviceable-PIN list has not been configured. In that case, the store will confirm availability after you place an order. Contact PahadiKiltu on WhatsApp if you need confirmation before ordering.',
      ],
    },
    '/returns': {
      title: 'Returns & Refunds',
      paragraphs: [
        'Contact us as soon as possible if an order arrives damaged or incorrect.',
        'Return and refund eligibility can depend on the product and its condition. Please confirm the applicable terms with our team before placing an order.',
      ],
    },
    '/privacy': {
      title: 'Privacy',
      paragraphs: [
        'We use your name, mobile number, email address, delivery address, and order details to process and track orders. Delivery instructions are used to help complete delivery. Contact form details are used to reply to your message.',
        'Order information is stored by the store service. When order email is configured, a confirmation is sent to the customer and a notification to the store. Order tracking requires the order number and the phone number used at checkout. Online payment processing, when available, is handled by the configured payment provider.',
      ],
    },
    '/terms': {
      title: 'Terms & Conditions',
      paragraphs: [
        'Product availability and prices are checked against the live catalogue when an order is submitted. An order can be placed only when the requested products are available.',
        'Delivery area and estimated timing are confirmed for the address. Contact us if you need product, delivery or policy details before ordering.',
      ],
    },
  }
  const policy = policies[path]
  return `<section class="page-card section-block policy-page"><p class="eyebrow">PahadiKiltu information</p><h1>${policy.title}</h1>${policy.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}<p>${link('/contact-us', 'Contact Us', 'btn secondary')}</p></section>`
}

function faqPage() {
  const entries = [
    ['How do I place an order?', 'Add products to your cart, review the items, enter delivery details, then choose Cash on Delivery or UPI at checkout.'],
    ['Which payment methods are available?', 'Cash on Delivery is available. UPI is offered through Razorpay when the store has configured its payment keys.'],
    ['Can you deliver to my PIN code?', 'Delivery availability is checked at checkout when the store has configured serviceable PIN codes. Until then, availability is unverified and the store will confirm it after an order is placed.'],
    ['How can I track an order?', 'Open My Account and enter your order number and checkout phone number to view its latest status and any tracking reference.'],
    ['What if an item arrives damaged or spoiled?', 'Please contact us with your order number and details so the team can review the issue and explain the applicable options.'],
    ['Can I change or cancel an order?', 'Contact the store as soon as possible. Changes depend on the order and its processing status.'],
  ]
  return `<section class="page-card section-block policy-page"><p class="eyebrow">Helpful information</p><h1>Frequently Asked Questions</h1>${entries.map(([question, answer]) => `<details class="faq-item"><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join('')}<p>${link('/contact-us', 'Contact Us', 'btn secondary')}</p></section>`
}

const state = {
  cartItems: JSON.parse(localStorage.getItem('pahaditokri_cart') || '[]').map((item) => ({
    ...item,
    id: item.variantId ? `${item.sku || item.id}:${item.variantId}` : item.sku || item.id,
  })),
  wishlistSkus: JSON.parse(localStorage.getItem('pahaditokri_wishlist') || '[]'),
  productReviews: {},
  trackedOrder: null,
  admin: null,
  adminTab: 'products',
  storefrontImages: {},
  photoStories: [],
  adminImages: [],
  adminProducts: [],
  adminOrders: [],
  adminReviews: [],
  adminPhotoStories: [],
  adminImagesLoaded: false,
  siteContent: null,
  adminContent: null,
  checkoutStep: 1,
  checkoutCustomer: {},
  checkoutFieldTouched: {},
  checkoutErrors: {},
  checkoutPaymentMethod: 'cod',
  checkoutServiceability: null,
}
const defaultStoryContent = {
  title: 'Our Story – PahadiKiltu',
  subtitle: 'Bringing the Taste, Tradition and Treasures of Himachal Closer to You',
  introduction: [
    'Every mountain has a story, and every tradition has a taste. PahadiKiltu was created with a simple thought — to bring the richness of Himachal Pradesh to your doorstep.',
    'Inspired by the beauty of the mountains and the warmth of Pahadi culture, PahadiKiltu is a place where nature, tradition, and everyday essentials come together.',
  ],
  meaningTitle: 'The Meaning Behind PahadiKiltu',
  meaning: [
    'A Kiltu is a traditional Himachali carrying basket, used to carry fruits, vegetables, and other essentials from one place to another. It represents the hardworking spirit, simplicity, and connection with nature that define mountain life.',
    'Inspired by this traditional basket, we chose the name PahadiKiltu to carry the flavours, culture, and heritage of Himachal into modern homes.',
  ],
  offeringsTitle: 'What We Bring to You',
  offeringsIntroduction: 'We bring together a carefully selected range of products inspired by the Himalayan lifestyle:',
  offerings: [
    { title: 'Fresh Fruits', description: 'Enjoy the natural goodness of seasonal fruits.' },
    { title: 'Dry Fruits', description: 'A delicious collection of nutritious nuts and dried fruits.' },
    { title: 'Grains & Pulses', description: 'Everyday essentials for wholesome meals.' },
    { title: 'Traditional Pahadi Food', description: 'Discover the unique flavours of Himachal.' },
    { title: 'Traditional Clothing', description: 'Explore clothing inspired by the colours, designs, and cultural heritage of the mountains.' },
  ],
  visionTitle: 'Our Vision',
  vision: [
    'We want to make the treasures of Himachal more accessible while celebrating the traditions and products that make our region special.',
    'Our vision is to create a platform that connects customers with the flavours, lifestyle, and cultural identity of the mountains.',
  ],
  moreTitle: 'More Than Just Shopping',
  more: [
    'PahadiKiltu is not just an online store. It is an effort to celebrate our roots, support appreciation for traditional products, and share a little piece of Himachal with every customer.',
    'Whether it is the taste of mountain produce, the comfort of traditional food, or the beauty of Pahadi clothing, we want every product to tell a story.',
  ],
  closing: 'Carrying the Spirit of the Mountains, One Kiltu at a Time!',
  tagline: 'PahadiKiltu – Taste Tradition. Feel the Mountains.',
}
const defaultBlogContent = {
  title: 'The Pahadi Journal',
  subtitle: 'Stories, Flavours & Traditions from the Himalayas',
  welcome: 'Welcome to the PahadiKiltu Blog — your little corner of the mountains!',
  introduction: [
    'Explore the flavours of Himachal, learn about traditional Pahadi food, discover the goodness of seasonal fruits and grains, and get inspired by the beautiful clothing and traditions of our hills.',
    'From the farms and orchards to traditional kitchens and mountain homes, every story brings you closer to the Himalayan way of life.',
  ],
  callout: 'Discover. Learn. Celebrate Pahadi Culture.',
  storiesTitle: 'Explore Our Stories',
  stories: [
    { title: 'The Taste of Himachal: Traditional Foods You Must Try', description: 'Discover the delicious world of Himachali cuisine, from Siddu and Madra to Babru and other traditional dishes. Learn about the ingredients, flavours, and food traditions that make Himachal special.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Traditional food served for a meal' },
    { title: 'Kinnauri Rajma: A Taste of the Mountains', description: 'Explore the unique appeal of Kinnauri Rajma, its place in traditional mountain meals, and delicious ways to prepare this popular Pahadi pulse.', image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e1?auto=format&fit=crop&w=1200&q=85', imageAlt: 'A wholesome bowl of food' },
    { title: 'From Himalayan Orchards: The Goodness of Fresh Fruits', description: 'Discover the fruits associated with Himachal’s beautiful orchards, including apples, cherries, plums, apricots, and more. Learn about seasonal varieties and ways to enjoy them.', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1200&q=85', imageAlt: 'A colorful selection of fresh fruit' },
    { title: 'Dry Fruits: Small Bites, Big Goodness', description: 'Get to know almonds, walnuts, apricot kernels, and other dry fruits. Explore their nutritional value and simple ways to include them in your everyday diet.', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Assorted nuts and dry fruits' },
    { title: 'The Traditional Himachali Kiltu: A Basket Full of Heritage', description: 'Learn about the traditional Kiltu, its everyday use in mountain life, and why this simple basket inspired the name of PahadiKiltu.', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85', imageAlt: 'A green mountain landscape' },
    { title: 'The Beauty of Himachali Traditional Clothing', description: 'Discover the colourful world of Pahadi clothing, traditional caps, shawls, patterns, and regional styles that reflect the cultural identity of Himachal Pradesh.', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Traditional clothing and textile patterns' },
    { title: 'Grains and Pulses: The Foundation of Pahadi Food', description: 'Explore the grains and pulses used in traditional mountain kitchens and learn how they contribute to wholesome everyday meals.', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Golden grain field' },
  ],
  promiseTitle: 'Our Promise',
  promise: 'At PahadiKiltu, we believe that every product has a story worth sharing. Through our blog, we hope to preserve traditional knowledge, celebrate local culture, and inspire you to explore the richness of the Himalayas.',
  closing: 'Stay connected with the mountains. There is always another Pahadi story to discover!',
}
const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const root = document.querySelector('#root')
const whatsappNumber = '917018777497'
let mediaObserver
localStorage.removeItem('pahaditokri_auth')
localStorage.removeItem('pahaditokri_admin')
localStorage.removeItem('pahaditokri_orders')
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]))
const parsePrice = (price) => Number(price.replace(/[^0-9.]/g, '')) || 0
const formatQuantity = (quantity, unit = 'kg') => unit === 'piece'
  ? `${quantity} ${quantity === 1 ? 'item' : 'items'}`
  : quantity < 1 ? `${Math.round(quantity * 1000)} g` : `${Number.isInteger(quantity) ? quantity : Number(quantity.toFixed(2))} kg`
const purchaseStepFor = (product) => {
  if (['dried-fruits', 'dry-fruits'].includes(product?.categorySlug)) return 0.25
  return product?.categorySlug === 'grains' ? 1 : 0.5
}
const productPackSizes = (product) => {
  if (['dried-fruits', 'dry-fruits'].includes(product?.categorySlug)) return [0.25, 0.5, 1]
  return product?.categorySlug === 'grains' ? [1, 2, 5] : [0.5, 1]
}
const formatPackSize = (weight) => weight < 1 ? `${Math.round(weight * 1000)} g` : `${weight} kg`
const itemWithCartData = (item, categoryName, quantity = 1, variant, categorySlug = '') => ({
  ...item,
  id: variant ? `${item.sku}:${variant.id}` : item.sku,
  categoryName,
  categorySlug,
  quantity,
  unit: item.unit || 'kg',
  ...(variant ? {
    variantId: variant.id,
    variantLabel: [variant.size, variant.color, variant.material].join(' · '),
    price: `₹${variant.priceInRupees}/item`,
    priceNumber: Number(variant.priceInRupees),
  } : { priceNumber: parsePrice(item.price) }),
})
const storefrontImage = (target, fallback) => state.storefrontImages[target] || fallback
const cartTotals = () => {
  const subtotal = state.cartItems.reduce((total, item) => total + item.priceNumber * item.quantity, 0)
  const shipping = subtotal > 0 ? 49 : 0
  const gst = Math.round(subtotal * 0.05 * 100) / 100
  return { subtotal, shipping, gst, total: Math.round((subtotal + shipping + gst) * 100) / 100 }
}
let allProducts = productCategories.flatMap((category) => category.items.map((item) => ({ ...item, categorySlug: category.slug, categoryName: category.name })))
const saveState = () => {
  localStorage.setItem('pahaditokri_cart', JSON.stringify(state.cartItems))
  localStorage.setItem('pahaditokri_wishlist', JSON.stringify(state.wishlistSkus))
}
const cartItemCount = () => state.cartItems.length
const link = (path, label, className = '') => `<a href="${path}" class="${className}" data-route>${label}</a>`
const whatsappLink = (message) => {
  const number = state.siteContent?.whatsappNumber || whatsappNumber
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
let razorpayScriptPromise
function loadRazorpayCheckout() {
  if (window.Razorpay) return Promise.resolve()
  if (!razorpayScriptPromise) {
    razorpayScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => window.Razorpay ? resolve() : reject(new Error('UPI checkout could not be loaded.'))
      script.onerror = () => reject(new Error('UPI checkout could not be loaded.'))
      document.head.append(script)
    }).catch((error) => {
      razorpayScriptPromise = null
      throw error
    })
  }
  return razorpayScriptPromise
}

function updateCatalogImages(categories, images = {}, photoStories = []) {
  state.storefrontImages = images
  state.photoStories = photoStories
  if (images['storefront:site-background']) {
    document.documentElement.style.setProperty('--orchard-background', `url("${images['storefront:site-background']}")`)
  } else {
    document.documentElement.style.removeProperty('--orchard-background')
  }
  for (const updatedCategory of categories) {
    const category = productCategories.find((entry) => entry.slug === updatedCategory.slug)
    if (!category) continue
    category.name = updatedCategory.name
    category.description = updatedCategory.description
    category.image = updatedCategory.image
    category.items = updatedCategory.items.map((updatedItem) => ({
      ...category.items.find((entry) => entry.sku === updatedItem.sku),
      ...updatedItem,
    }))
  }
  farmMedia[0].image = storefrontImage('storefront:farm-fields', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85')
  showcaseVideos[2].poster = farmMedia[0].image
  farmMedia[1].image = productCategories[0].items[0].image
  farmMedia[2].poster = productCategories[0].items[1].image
  farmMedia[3].image = grainsCategory.image
  farmMedia[4].image = storefrontImage('storefront:farm-packing', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85')
  farmMedia[5].poster = grainsCategory.image
  showcaseVideos[3].poster = storefrontImage('storefront:farm-market-produce', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85')
  farmMedia[7].poster = showcaseVideos[3].poster
  allProducts = productCategories.flatMap((category) => category.items.map((item) => ({ ...item, categorySlug: category.slug, categoryName: category.name })))
  state.cartItems = state.cartItems.map((cartItem) => {
    const product = allProducts.find((item) => item.sku === cartItem.sku)
    if (!product) return cartItem
    return {
      ...cartItem,
      id: cartItem.variantId ? `${product.sku}:${cartItem.variantId}` : product.sku,
      name: product.name,
      categoryName: product.categoryName,
      categorySlug: product.categorySlug,
      unit: product.unit || 'kg',
      price: cartItem.variantId
        ? `₹${product.variants?.find((variant) => variant.id === cartItem.variantId)?.priceInRupees || 0}/item`
        : product.price,
      priceNumber: cartItem.variantId
        ? Number(product.variants?.find((variant) => variant.id === cartItem.variantId)?.priceInRupees) || 0
        : parsePrice(product.price),
      image: product.image,
    }
  })
  saveState()
}

async function loadCatalogImages({ renderWhenUnchanged = true } = {}) {
  const previousStorefront = JSON.stringify({
    categories: productCategories,
    images: state.storefrontImages,
    photoStories: state.photoStories,
    content: state.siteContent,
  })
  const [catalogResponse, contentResponse] = await Promise.all([
    fetch(`${API_BASE_URL}/api/products`),
    fetch(`${API_BASE_URL}/api/content`),
  ])
  if (!catalogResponse.ok) throw new Error('Product images could not be loaded.')
  const catalog = await catalogResponse.json()
  const contentResult = await contentResponse.json().catch(() => ({}))
  if (contentResponse.ok && contentResult.content) state.siteContent = contentResult.content
  if (Array.isArray(catalog.categories)) updateCatalogImages(catalog.categories, catalog.storefrontImages, catalog.photoStories)
  void loadReviewSummaries()
  const storefrontChanged = previousStorefront !== JSON.stringify({
    categories: productCategories,
    images: state.storefrontImages,
    photoStories: state.photoStories,
    content: state.siteContent,
  })
  if (window.location.pathname !== '/admin' && (renderWhenUnchanged || storefrontChanged)) render()
}

function productCard(item) {
  const isPiece = item.unit === 'piece'
  const stock = isPiece
    ? (item.variants || []).reduce((total, variant) => total + (Number(variant.availableQuantity) || 0), 0)
    : Number(item.availableQuantity) || 0
  const unavailable = item.isAvailable === false || (isPiece ? stock < 1 : stock < purchaseStepFor(item))
  const stockBadge = isPiece
    ? { label: unavailable ? 'Out of stock' : `${stock} ${stock === 1 ? 'item' : 'items'} available`, lowStock: false }
    : getAvailabilityBadge(stock, unavailable)
  const quantityOptions = isPiece ? [] : productPackSizes(item).filter((quantity) => quantity <= stock)
  const reviews = state.productReviews[item.sku]
  const rating = reviews?.count ? `${reviews.average.toFixed(1)} ★ (${reviews.count})` : reviews?.error ? 'Reviews unavailable' : 'No reviews yet'
  const wishlisted = state.wishlistSkus.includes(item.sku)
  const detailPath = `/product/${encodeURIComponent(item.sku)}`
  const actions = isPiece
    ? link(detailPath, 'Choose size & colour', 'btn secondary')
    : `<label class="quantity-picker">Pack size<select aria-label="Pack size for ${escapeHtml(item.name)}" data-product-quantity ${unavailable ? 'disabled' : ''}>${quantityOptions.map((quantity) => `<option value="${quantity}">${formatQuantity(quantity)}</option>`).join('')}</select></label><button class="btn primary catalog-add-button" type="button" data-add="${escapeHtml(item.sku)}" ${unavailable ? 'disabled' : ''}>${unavailable ? 'Unavailable' : 'Add to Cart'}</button><button class="btn secondary catalog-buy-button" type="button" data-buy="${escapeHtml(item.sku)}" ${unavailable ? 'disabled' : ''}>Buy Now</button>`
  return `<article class="catalog-product-card" data-product-card data-order="${allProducts.findIndex((product) => product.sku === item.sku)}" data-name="${escapeHtml(`${item.name} ${item.categoryName} ${item.info}`.toLowerCase())}" data-category="${item.categorySlug}" data-price="${parsePrice(item.price)}" data-stock="${stock}"><div class="catalog-product-image"><a href="${detailPath}" data-route aria-label="View ${escapeHtml(item.name)} details"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"></a><span class="availability-badge${stockBadge.lowStock ? ' availability-badge-low-stock' : ''}">${escapeHtml(stockBadge.label)}</span><button class="wishlist-toggle" type="button" data-wishlist="${escapeHtml(item.sku)}" aria-label="${wishlisted ? 'Remove' : 'Add'} ${escapeHtml(item.name)} ${wishlisted ? 'from' : 'to'} wishlist" aria-pressed="${wishlisted}">${wishlisted ? '♥' : '♡'}</button></div><div class="catalog-product-content"><p class="catalog-product-category">${escapeHtml(item.categoryName)}</p><h3>${link(detailPath, escapeHtml(item.name))}</h3><p class="catalog-product-rating" aria-label="${escapeHtml(rating)}">${escapeHtml(rating)}</p><p class="catalog-product-description">${escapeHtml(item.info)}</p><p class="catalog-product-price">${escapeHtml(item.price)}</p>${actions}</div></article>`
}

function rajmaEnquiryCard() {
  const message = 'Hello PahadiKiltu, please share the current price and availability for Kinnauri Rajma.'
  return `<article class="catalog-product-card rajma-enquiry-card" data-product-card data-order="999999" data-name="kinnauri rajma traditional pulses" data-category="traditional-pulses" data-price="enquiry" data-stock="0"><div class="catalog-product-image"><img src="${escapeHtml(pulsesImage)}" alt="Traditional pulses" loading="lazy"><span class="availability-badge">Price on enquiry</span></div><div class="catalog-product-content"><p class="catalog-product-category">Traditional Pulses</p><h3>Kinnauri Rajma</h3><p class="catalog-product-description">Authentic mountain pulses. Contact us for the current price and availability.</p><p class="catalog-product-price">Price on enquiry</p><a class="btn secondary" href="${whatsappLink(message)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div></article>`
}

function showToast(message, type = 'success') {
  const container = document.querySelector('#toast-container')
  if (!container) return
  const toast = document.createElement('div')
  toast.className = `toast toast-${type}`
  toast.setAttribute('role', 'status')
  toast.textContent = message
  container.append(toast)
  requestAnimationFrame(() => toast.classList.add('toast-visible'))
  window.setTimeout(() => {
    toast.classList.remove('toast-visible')
    window.setTimeout(() => toast.remove(), 220)
  }, 2200)
}

async function completeCheckoutOrder(order, message, followupLink) {
  state.cartItems = []
  state.checkoutStep = 1
  state.checkoutCustomer = {}
  state.checkoutErrors = {}
  state.checkoutFieldTouched = {}
  state.checkoutServiceability = null
  state.checkoutPaymentMethod = 'cod'
  lastCheckedPincode = ''
  saveState()
  try {
    await loadCatalogImages()
  } catch (error) {
    console.error('Order completed, but the product catalog could not be refreshed:', error)
  }
  const success = document.querySelector('#order-success')
  if (!success) return
  success.textContent = message
  if (followupLink) {
    const linkElement = document.createElement('a')
    linkElement.href = followupLink
    linkElement.target = '_blank'
    linkElement.rel = 'noopener noreferrer'
    linkElement.textContent = 'Message the store on WhatsApp'
    success.append(' ', linkElement)
  }
  success.hidden = false
  showToast('Order confirmed')
}

function markClicked(element, message) {
  if (!element) return
  element.classList.add('is-clicked')
  window.setTimeout(() => element.classList.remove('is-clicked'), 500)
  showToast(message)
}

function header() {
  const productNavigation = `<div class="nav-product-menu"><button type="button" class="nav-product-toggle" aria-expanded="false" aria-controls="product-subnavigation">Products <span aria-hidden="true">⌄</span></button><div class="nav-product-submenu" id="product-subnavigation" aria-label="Product categories">${link('/products', 'All products', 'nav-product-category')}${productCategories.map((category) => link(`/products/${category.slug}`, escapeHtml(category.name), 'nav-product-category')).join('')}</div></div>`
  const accountLinks = state.admin
    ? `${link('/admin', 'Store Admin')}<span class="account-name">Hi, Admin</span><button type="button" class="header-action" data-admin-logout>Logout</button>`
    : link('/admin', 'Store Admin')
  const links = state.siteContent?.navigation?.length
    ? [...state.siteContent.navigation]
    : [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About' },
        { path: '/our-story', label: 'Our Story' },
        { path: '/blog', label: 'Blog' },
        { path: '/farm', label: 'Farm Stories' },
        { path: '/products', label: 'Products' },
        { path: '/cart', label: `Cart (${cartItemCount()})` },
        { path: '/contact-us', label: 'Contact Us' },
      ]
  const hasProductsLink = links.some((item) => item.path === '/products')
  const navigation = links.map((item) => {
    if (item.path === '/products') return productNavigation
    return item.path === '/cart'
      ? link(item.path, `${item.label.replace(/\s*\(\d+\)$/, '')} (${cartItemCount()})`)
      : link(item.path, item.label)
  })
  if (!hasProductsLink) navigation.splice(3, 0, productNavigation)
  if (!links.some((item) => item.path === '/wishlist')) navigation.push(link('/wishlist', `Wishlist (${state.wishlistSkus.length})`))
  if (!links.some((item) => item.path === '/account')) navigation.push(link('/account', 'My Account'))
  return `<header class="site-header"><div class="brand"><img src="${storefrontImage('storefront:site-logo', pahadiKiltuLogo)}" alt="${escapeHtml(state.siteContent?.brandName || 'PahadiKiltu')} logo"></div><button type="button" class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="site-navigation"><span aria-hidden="true">☰</span></button><nav id="site-navigation" aria-label="Main navigation">${navigation.join(' ')} ${accountLinks}<form class="header-search-form" id="header-search-form" role="search"><input type="search" name="query" placeholder="Search products" aria-label="Search products"><button type="submit" class="btn secondary">Search</button></form></nav></header>`
}

function renderCmsPageSections(pageKey, excludeIds = []) {
  const sections = state.siteContent?.pages?.[pageKey]?.sections ?? defaultPageSections[pageKey] ?? []
  return sections.filter((section) => !excludeIds.includes(section.id)).map((section) => {
    const body = String(section.text || '').split(/\r?\n/).map((paragraph) => paragraph.trim()).filter(Boolean).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')
    if (section.type === 'gallery') {
      const items = section.items.filter((item) => item.src).map((item) => {
        const videoType = item.mimeType || (item.src.toLowerCase().split('?')[0].endsWith('.webm') ? 'video/webm' : 'video/mp4')
        const media = item.kind === 'video'
          ? `<video controls playsinline preload="metadata" poster="${escapeHtml(item.poster || '')}" aria-label="${escapeHtml(item.alt || item.title)}"><source src="${escapeHtml(item.src)}" type="${escapeHtml(videoType)}"></video>`
          : `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.title)}" loading="lazy">`
        return `<article class="cms-page-media-card">${media}<div><p class="eyebrow">${escapeHtml(item.label)}</p><h3>${escapeHtml(item.title)}</h3>${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}</div></article>`
      }).join('')
      return `<section class="section-block cms-page-gallery"><div class="section-heading"><div>${section.eyebrow ? `<p class="eyebrow">${escapeHtml(section.eyebrow)}</p>` : ''}<h2>${escapeHtml(section.heading)}</h2>${body}</div></div><div class="cms-page-gallery-grid">${items}</div></section>`
    }
    return `<section class="section-block cms-page-text">${section.eyebrow ? `<p class="eyebrow">${escapeHtml(section.eyebrow)}</p>` : ''}${section.heading ? `<h2>${escapeHtml(section.heading)}</h2>` : ''}${body}</section>`
  }).join('')
}

function homePage() {
  const content = state.siteContent?.home || {}
  const hiddenSections = new Set(state.siteContent?.hiddenHomeSections || [])
  const pageSections = state.siteContent?.pages?.home?.sections ?? defaultPageSections.home
  const homeGallery = pageSections.find((section) => section.id === 'home-media-gallery')
  const customBlocks = (state.siteContent?.customBlocks || [])
    .filter((block) => block.enabled !== false)
    .map((block) => {
      const image = block.image ? `<img src="${escapeHtml(block.image)}" alt="${escapeHtml(block.title)}" loading="lazy">` : ''
      const action = block.path && block.buttonLabel ? link(block.path, block.buttonLabel, 'btn secondary') : ''
      return `<section class="section-block cms-custom-block"><div>${block.title ? `<h2>${escapeHtml(block.title)}</h2>` : ''}${block.text ? `<p>${escapeHtml(block.text)}</p>` : ''}${action}</div>${image}</section>`
    }).join('')
  const categoryCards = [
    { title: 'Fresh Fruits', image: productCategories[0].image, path: '/products/fresh-fruits', note: 'Fresh seasonal picks' },
    { title: 'Dry Fruits', image: productCategories[1].image, path: '/products/dried-fruits', note: 'Naturally satisfying snacks' },
    { title: 'Grains & Pulses', image: grainsCategory.image, path: '/products?category=grains-pulses', note: 'Wholesome pantry staples' },
    { title: 'Traditional Foods', image: productCategories.find((category) => category.slug === 'traditional-foods').image, path: '/products/traditional-foods', note: 'Traditional Himachali flavours' },
    { title: 'Pahadi Clothing', image: productCategories.find((category) => category.slug === 'pahadi-clothing').image, path: '/products/pahadi-clothing', note: 'Inspired by mountain traditions' },
    { title: 'Accessories', image: productCategories.find((category) => category.slug === 'traditional-accessories').image, path: '/products/traditional-accessories', note: 'Local craft and culture' },
  ]
  const driedApricot = allProducts.find((product) => product.sku === 'dried-fruits-dried-apricot')
  const rajmaProduct = findKinnauriRajmaProduct(allProducts)
  const rajmaCard = rajmaProduct ? productCard(rajmaProduct) : rajmaEnquiryCard()
  const featuredProducts = `${rajmaCard}${driedApricot ? productCard(driedApricot) : ''}`
  const comboCards = [
    { title: 'Build a fruit basket', description: 'Choose your favourite seasonal fruit and quantities from the catalogue.', image: productCategories[0].image, path: '/products/fresh-fruits', action: 'Choose fruits' },
    { title: 'Stock up on grains', description: 'Browse grain staples and choose the quantities that suit your home.', image: grainsCategory.image, path: '/products/grains', action: 'Shop grains' },
  ]
  const photoStories = [
    ...(homeGallery?.items || []).filter((item) => item.src).map((item) => ({
      title: item.title,
      label: item.label,
      description: item.description,
      video: item.kind === 'video' ? item.src : '',
      mimeType: item.mimeType || '',
      image: item.kind === 'video' ? item.poster : item.src,
      alt: item.alt || item.title,
    })),
    ...state.photoStories.map((story) => ({ ...story, alt: story.title })),
  ]
  const photoStoryCards = photoStories.map((story, index) => {
    const videoType = story.mimeType || (story.video.toLowerCase().split('?')[0].endsWith('.webm') ? 'video/webm' : 'video/mp4')
    const visual = story.video
      ? `<video muted loop playsinline preload="none" poster="${escapeHtml(story.image)}" aria-label="${escapeHtml(story.alt)}" data-auto-play><source src="${escapeHtml(story.video)}" type="${escapeHtml(videoType)}"></video>`
      : `<img src="${escapeHtml(story.image)}" alt="${escapeHtml(story.alt)}" loading="lazy" decoding="async">`
    const caption = story.video
      ? `<span class="photo-story-caption"><small>${escapeHtml(story.label)}</small><strong>${escapeHtml(story.title)}</strong><span>${escapeHtml(story.description)}</span><button type="button" class="photo-video-toggle" data-video-toggle>Play clip</button></span><span class="photo-motion-badge"><span aria-hidden="true"></span> Moving picture</span>`
      : `<span class="photo-story-caption"><small>${escapeHtml(story.label)}</small><strong>${escapeHtml(story.title)}</strong>${story.description ? `<span>${escapeHtml(story.description)}</span>` : ''}</span><span class="photo-motion-badge"><span aria-hidden="true"></span> Fresh picks</span>`
    return `<article class="photo-story-card${index === 0 ? ' photo-story-featured' : ''}${story.video ? ' photo-story-video' : ''}" data-photo-story>${visual}${caption}</article>`
  }).join('')
  const heroBackground = storefrontImage('storefront:home-hero', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85')
  const heroSection = hiddenSections.has('hero') ? '' : `<section class="hero-section"><img class="hero-landscape" src="${escapeHtml(heroBackground)}" alt="Himalayan mountain landscape" fetchpriority="high"><div class="hero-copy-block"><p class="eyebrow">${escapeHtml(content.eyebrow || 'Taste · Tradition · Himachal')}</p><h1>${escapeHtml(content.title || 'The Goodness of Himachal, Delivered to Your Doorstep.')}</h1><p class="hero-copy">${escapeHtml(content.description || 'Explore fresh mountain produce, traditional foods and authentic Pahadi clothing.')}</p><p class="hero-assurance">${escapeHtml(content.assurance || 'A little piece of Himachal in every purchase.')}</p><div class="hero-actions">${link('/products', 'Shop Now', 'btn primary')}<a href="#himachal" class="btn secondary">Explore Himachal</a></div><p class="hero-origin">${escapeHtml(content.origin || '')}</p></div><div class="hero-visual" aria-label="Explore the product range"><figure><img src="${productCategories[0].items[0].image}" alt="Apple product inspiration" loading="lazy"><figcaption>Fresh fruit</figcaption></figure><figure><img src="${productCategories[1].items[3]?.image || productCategories[1].image}" alt="Dried apricot product inspiration" loading="lazy"><figcaption>Dry fruits</figcaption></figure><figure><img src="${grainsCategory.image}" alt="Grain product inspiration" loading="lazy"><figcaption>Grains &amp; pulses</figcaption></figure></div></section>`
  const storiesSection = hiddenSections.has('stories') || !homeGallery ? '' : `<section class="section-block photo-stories-section home-media-section"><div class="section-heading"><div>${homeGallery.eyebrow ? `<p class="eyebrow">${escapeHtml(homeGallery.eyebrow)}</p>` : ''}<h2>${escapeHtml(homeGallery.heading)}</h2>${homeGallery.description ? `<p class="section-caption">${escapeHtml(homeGallery.description)}</p>` : ''}</div><span class="video-live-badge"><span aria-hidden="true"></span> Photos &amp; moving clips</span></div><div class="photo-stories-grid">${photoStoryCards}</div></section>`
  const categoriesSection = hiddenSections.has('categories') ? '' : `<section class="section-block category-section"><div class="section-heading"><div><p class="eyebrow">Discover the PahadiKiltu range</p><h2>Explore Our Collections</h2></div>${link('/products', 'View all products', 'text-link')}</div><div class="home-category-grid">${categoryCards.map((category) => `<a class="home-category-card" href="${category.path}" data-route><img src="${category.image}" alt="${escapeHtml(category.title)}" loading="lazy"><span><strong>${escapeHtml(category.title)}</strong><small>${escapeHtml(category.note)}</small></span></a>`).join('')}</div></section>`
  const productsSection = hiddenSections.has('products') ? '' : `<section class="section-block catalogue-feature"><div class="section-heading"><div><p class="eyebrow">A taste of the mountains</p><h2>Featured Products</h2></div>${link('/products', 'Shop all products', 'text-link')}</div><div class="home-product-grid">${featuredProducts}</div></section>`
  const himachalSection = hiddenSections.has('himachal') ? '' : `<section id="himachal" class="section-block himachal-section"><img src="${storefrontImage('storefront:about-mountains', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80')}" alt="Himalayan mountain landscape" loading="lazy"><div class="himachal-intro"><p class="eyebrow">Our story</p><h2>From the Hills of Himachal</h2><p>We want to bring authentic Himachali products to every home while celebrating the traditions, flavours, and people of our mountain region.</p>${link('/our-story', 'Read Our Story', 'btn secondary')}</div></section>`
  const combosSection = hiddenSections.has('combos') ? '' : `<section class="section-block combo-section"><div class="section-heading"><div><p class="eyebrow">Make it your own</p><h2>Combos &amp; Everyday Picks</h2><p class="section-caption">Choose products and quantities from the live catalogue. No bundle discount is applied.</p></div></div><div class="combo-grid">${comboCards.map((combo) => `<article class="combo-card"><img src="${combo.image}" alt="${combo.title}" loading="lazy"><div><h3>${combo.title}</h3><p>${combo.description}</p>${link(combo.path, combo.action, 'btn secondary')}</div></article>`).join('')}</div></section>`
  const whySection = hiddenSections.has('why') ? '' : `<section class="section-block why-section"><p class="eyebrow">The PahadiKiltu promise</p><h2>Why Choose PahadiKiltu?</h2><div class="why-grid"><article><span aria-hidden="true">01</span><h3>Himachal-inspired range</h3><p>Explore products and traditions inspired by life in the mountains.</p></article><article><span aria-hidden="true">02</span><h3>Carefully selected</h3><p>Product details and availability are shown clearly before ordering.</p></article><article><span aria-hidden="true">03</span><h3>Transparent pricing</h3><p>Prices, delivery charges, and order totals are displayed at checkout.</p></article><article><span aria-hidden="true">04</span><h3>Secure ordering</h3><p>Choose Cash on Delivery or use the configured online checkout.</p></article><article><span aria-hidden="true">05</span><h3>Customer support</h3><p>Contact our team directly on WhatsApp if you need help.</p></article></div></section>`
  const reviewsSection = hiddenSections.has('reviews') ? '' : `<section class="section-block reviews-section"><p class="eyebrow">Your experience matters</p><h2>Customer Reviews</h2><p>Verified customer feedback will appear here as we collect it. We don’t publish unverified testimonials.</p></section>`
  const deliverySection = hiddenSections.has('delivery') ? '' : `<section class="section-block delivery-section"><div><p class="eyebrow">Before you order</p><h2>Delivery Information</h2><p>Delivery charge: ₹49 per order. Delivery areas and estimated timing are confirmed for your address—message us on WhatsApp before ordering if you’d like to check.</p></div><a class="btn primary" href="${whatsappLink('Hello PahadiKiltu, please confirm delivery availability and estimated timing for my area.')}" target="_blank" rel="noopener noreferrer">Check delivery on WhatsApp</a></section>`
  return `<div class="home-layout">${heroSection}${categoriesSection}${productsSection}${himachalSection}${whySection}${storiesSection}${combosSection}${reviewsSection}${deliverySection}${customBlocks}${renderCmsPageSections('home', ['home-media-gallery'])}</div>`
}

function farmStoriesPage() {
  const content = state.siteContent?.farm || {}
  const pageSections = state.siteContent?.pages?.farm?.sections ?? defaultPageSections.farm
  const gallery = pageSections.find((section) => section.id === 'farm-media-gallery')
  const items = gallery?.items || []
  const cards = items.map((item) => {
    const isVideo = item.kind === 'video'
    const videoType = item.mimeType || (item.src.toLowerCase().split('?')[0].endsWith('.webm') ? 'video/webm' : 'video/mp4')
    const visual = isVideo
      ? `<video muted loop playsinline preload="none" poster="${escapeHtml(item.poster || '')}" aria-label="${escapeHtml(item.alt || item.title)}" data-auto-play><source src="${escapeHtml(item.src)}" type="${escapeHtml(videoType)}"></video>`
      : `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.title)}" loading="lazy">`
    const videoAction = isVideo ? '<button type="button" class="video-control-btn" data-video-toggle>Play Video</button>' : ''
    return `<article class="farm-media-card" data-media-type="${isVideo ? 'video' : 'photo'}"><div class="farm-media-visual">${visual}<span class="farm-media-badge">${isVideo ? 'Video' : 'Photo'}</span></div><div class="farm-media-content"><p class="farm-media-label">${escapeHtml(item.label)}</p><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p>${videoAction}</div></article>`
  }).join('')
  const heroImage = items.find((item) => item.kind === 'photo')?.src || defaultPageSections.farm[0].items[0].src
  const galleryMarkup = gallery ? `<section class="farm-gallery" aria-label="Farm photos and videos"><div class="farm-gallery-heading"><div>${gallery.eyebrow ? `<p class="eyebrow">${escapeHtml(gallery.eyebrow)}</p>` : ''}<h2>${escapeHtml(gallery.heading)}</h2></div><p id="farm-result-count" aria-live="polite">${items.length} ${items.length === 1 ? 'story' : 'stories'}</p></div><div class="farm-filter-list" role="group" aria-label="Filter farm stories"><button type="button" class="farm-filter-btn" data-farm-filter="all" aria-pressed="true">All</button><button type="button" class="farm-filter-btn" data-farm-filter="photo" aria-pressed="false">Photos</button><button type="button" class="farm-filter-btn" data-farm-filter="video" aria-pressed="false">Videos</button></div><div class="farm-media-grid">${cards || '<p class="blog-empty">Farm stories will be added soon.</p>'}</div></section>` : ''
  return `<div class="farm-layout"><section class="farm-hero"><div><p class="eyebrow">${escapeHtml(content.eyebrow || 'Field notes')}</p><h1>${escapeHtml(content.title || 'Farm Stories')}</h1><p>${escapeHtml(content.description || '')}</p><div class="hero-actions">${link('/products', content.shopLabel || 'Shop the Harvest', 'btn primary')}</div></div><img src="${escapeHtml(heroImage)}" alt="Green agricultural fields across a mountain valley" fetchpriority="high"></section>${galleryMarkup}${renderCmsPageSections('farm', ['farm-media-gallery'])}</div>`
}

function aboutPage() {
  const content = state.siteContent?.about
  const highlights = (content?.highlights || []).map((item) => `<article class="about-highlight-card"><img src="${storefrontImage(item.imageTarget, item.fallback)}" alt="${escapeHtml(item.title)}" loading="lazy"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></article>`).join('')
  const paragraphs = (content?.paragraphs || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')
  return `<div class="about-layout"><section class="about-hero"><div><p class="eyebrow">${escapeHtml(content?.eyebrow || 'From The Pahadi Himalayas')}</p><h1>${escapeHtml(content?.title || 'About PahadiKiltu')}</h1>${paragraphs}</div><img class="about-hero-image" src="${storefrontImage('storefront:about-mountains', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80')}" alt="Himalayan mountain farms" loading="lazy"></section><section class="about-highlights">${highlights}</section>${renderCmsPageSections('about')}</div>`
}

function storyPage() {
  const content = state.siteContent?.story || defaultStoryContent
  const paragraphs = (items) => items.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')
  const offerings = content.offerings.map((item) => `<article class="story-offering-card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></article>`).join('')
  return `<div class="story-layout"><section class="story-hero"><div class="story-hero-copy"><p class="eyebrow">Our Story</p><h1>${escapeHtml(content.title)}</h1><h2>${escapeHtml(content.subtitle)}</h2>${paragraphs(content.introduction)}</div><img src="${storefrontImage('storefront:story-hero', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85')}" alt="Himalayan mountains" fetchpriority="high"></section><section class="story-section story-two-column"><div><p class="eyebrow">Our name and heritage</p><h2>${escapeHtml(content.meaningTitle)}</h2>${paragraphs(content.meaning)}</div><img src="${storefrontImage('storefront:story-kiltu', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85')}" alt="Mountain landscape and fields" loading="lazy"></section><section class="story-section story-offerings"><div class="story-section-heading"><p class="eyebrow">Inspired by the Himalayan lifestyle</p><h2>${escapeHtml(content.offeringsTitle)}</h2><p>${escapeHtml(content.offeringsIntroduction)}</p></div><div class="story-offering-layout"><img src="${storefrontImage('storefront:story-products', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85')}" alt="Fresh produce from the hills" loading="lazy"><div class="story-offering-grid">${offerings}</div></div></section><section class="story-section story-two-column story-vision"><img src="${storefrontImage('storefront:story-vision', 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=85')}" alt="Green mountain landscape" loading="lazy"><div><p class="eyebrow">Looking ahead</p><h2>${escapeHtml(content.visionTitle)}</h2>${paragraphs(content.vision)}</div></section><section class="story-section story-closing"><p class="eyebrow">The heart of PahadiKiltu</p><h2>${escapeHtml(content.moreTitle)}</h2>${paragraphs(content.more)}<h3>${escapeHtml(content.closing)}</h3><p><strong>${escapeHtml(content.tagline)}</strong></p></section>${renderCmsPageSections('story')}</div>`
}

function blogPage() {
  const content = state.siteContent?.blog || defaultBlogContent
  const introduction = content.introduction.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')
  const stories = content.stories.map((story, index) => `<article class="blog-story-card"><div class="blog-story-image"><img src="${escapeHtml(story.image || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85')}" alt="${escapeHtml(story.imageAlt || story.title)}" loading="lazy"></div><div class="blog-story-copy"><p class="eyebrow">Story ${String(index + 1).padStart(2, '0')}</p><h3>${escapeHtml(story.title)}</h3><p>${escapeHtml(story.description)}</p></div></article>`).join('')
  return `<div class="blog-layout"><header class="blog-hero"><p class="eyebrow">PahadiKiltu Journal</p><h1>${escapeHtml(content.title)}</h1><h2>${escapeHtml(content.subtitle)}</h2><p class="blog-welcome">${escapeHtml(content.welcome)}</p>${introduction}<p class="blog-callout"><strong>${escapeHtml(content.callout)}</strong></p></header><section class="blog-stories-section"><div class="blog-section-heading"><p class="eyebrow">From the farms, kitchens and mountain homes</p><h2>${escapeHtml(content.storiesTitle)}</h2></div>${stories ? `<div class="blog-story-grid">${stories}</div>` : '<p class="blog-empty">New Pahadi stories are on their way. Please check back soon.</p>'}</section><section class="blog-promise"><p class="eyebrow">Rooted in the mountains</p><h2>${escapeHtml(content.promiseTitle)}</h2><p>${escapeHtml(content.promise)}</p><p class="blog-closing"><strong>${escapeHtml(content.closing)}</strong></p></section>${renderCmsPageSections('blog')}</div>`
}

function productsPage() {
  const search = new URLSearchParams(window.location.search)
  const selectedCategory = search.get('category') || ''
  const initialQuery = search.get('q') || ''
  const browseCategories = [
    { label: 'All Products', path: '/products' },
    { label: 'Fresh Fruits', path: '/products/fresh-fruits' },
    { label: 'Dry Fruits', path: '/products/dried-fruits' },
    { label: 'Grains & Pulses', path: '/products?category=grains-pulses' },
    { label: 'Traditional Foods', path: '/products/traditional-foods' },
    { label: 'Pahadi Clothing', path: '/products/pahadi-clothing' },
    { label: 'Traditional Accessories', path: '/products/traditional-accessories' },
  ]
  const rajmaExists = Boolean(findKinnauriRajmaProduct(allProducts))
  const cards = [...allProducts.map(productCard), ...(rajmaExists ? [] : [rajmaEnquiryCard()])].join('')
  const itemCount = allProducts.length + (rajmaExists ? 0 : 1)
  return `<div class="products-layout"><section class="page-card section-block products-hero"><p class="eyebrow">From our current catalogue</p><h1>Shop Products</h1><p>Search products, filter by price and availability, and choose 500 g or 1 kg packs. Stock updates as orders are placed.</p></section><div class="catalog-mobile-toolbar"><button type="button" class="catalog-menu-toggle" aria-label="Open product filters" aria-expanded="false" aria-controls="catalog-menu"><span aria-hidden="true">☰</span> Search &amp; filters</button></div><section class="catalogue-controls" id="catalog-menu" aria-label="Search and filter products"><label>Search products<input type="search" id="product-search" value="${escapeHtml(initialQuery)}" placeholder="Try apples or grains" autocomplete="off"></label><label>Category<select id="product-category-filter"><option value="">All categories</option>${productCategories.map((category) => `<option value="${category.slug}" ${selectedCategory === category.slug ? 'selected' : ''}>${escapeHtml(category.name)}</option>`).join('')}<option value="grains-pulses" ${selectedCategory === 'grains-pulses' ? 'selected' : ''}>Grains &amp; Pulses</option></select></label><label>Minimum price<input type="number" id="product-min-price" min="0" inputmode="numeric" placeholder="₹0"></label><label>Maximum price<input type="number" id="product-max-price" min="0" inputmode="numeric" placeholder="No limit"></label><label class="catalog-availability-filter"><input type="checkbox" id="product-in-stock"> In stock only</label><label>Sort by<select id="product-sort"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></label></section><div class="catalog-listing-layout"><aside class="catalog-category-sidebar" aria-label="Shop categories"><h2>Shop categories</h2>${browseCategories.map((category) => link(category.path, category.label, `catalog-category-link${category.path === window.location.pathname + window.location.search ? ' is-active' : ''}`)).join('')}</aside><div class="catalog-main-results"><p class="catalog-results" id="catalog-results" aria-live="polite">${itemCount} items</p><section class="catalog-product-grid" id="catalog-product-grid">${cards}</section><p class="catalog-empty" id="catalog-empty" hidden>No products match those filters. Try changing your search.</p></div></div></div>`
}

function categoryPage(slug) {
  const category = productCategories.find((entry) => entry.slug === slug)
  if (!category) return `<section class="page-card section-block"><h1>Category Not Found</h1><p>Please go back to our products page and choose a valid category.</p>${link('/products', 'Back to Products', 'btn primary')}</section>`
  const items = category.items.map((item) => ({ ...item, categorySlug: category.slug, categoryName: category.name }))
  const rajmaEnquiry = slug === 'traditional-pulses' && !findKinnauriRajmaProduct(allProducts)
    ? rajmaEnquiryCard()
    : ''
  const products = items.length || slug === 'traditional-pulses'
    ? `<section class="catalog-product-grid">${items.map(productCard).join('')}${rajmaEnquiry}</section>`
    : '<p class="catalog-empty">No products in this category yet. Please check back soon.</p>'
  return `<div class="products-layout"><section class="page-card section-block products-hero"><p class="eyebrow">Category Details</p><h1>${category.name}</h1><p>${category.description}</p>${link('/products', 'Browse all products', 'text-link')}</section>${products}</div>`
}

function productDetailPage(sku) {
  const product = allProducts.find((item) => item.sku === sku)
  if (!product) return `<section class="page-card section-block"><h1>Product Not Found</h1><p>This product may have been removed or is no longer available.</p>${link('/products', 'Browse all products', 'btn primary')}</section>`
  const isPiece = product.unit === 'piece'
  const variants = isPiece ? product.variants || [] : []
  const stock = isPiece
    ? variants.reduce((total, variant) => total + (Number(variant.availableQuantity) || 0), 0)
    : Number(product.availableQuantity) || 0
  const initialVariant = isPiece ? variants.find((variant) => Number(variant.availableQuantity) > 0) || variants[0] : null
  const unitPrice = Number(product.priceInRupees) || parsePrice(product.price)
  const packSizes = productPackSizes(product)
  const initialPackSize = packSizes.find((packSize) => stock >= packSize) || packSizes[0]
  const maxPacks = Math.min(Math.floor(99 / initialPackSize), Math.floor(stock / initialPackSize))
  const unavailable = product.isAvailable === false || (isPiece ? !variants.some((variant) => Number(variant.availableQuantity) > 0) : !packSizes.some((packSize) => stock >= packSize))
  const images = [...new Set([product.image, ...(product.galleryImages || [])].filter(Boolean))]
  const productPrice = isPiece && initialVariant
    ? `₹${initialVariant.priceInRupees}/item`
    : product.price
  const productStock = unavailable
    ? 'Currently unavailable'
    : isPiece
      ? `${initialVariant.availableQuantity} ${initialVariant.availableQuantity === 1 ? 'item' : 'items'} available in this variant`
      : `${formatQuantity(stock)} available`
  const purchaseControls = isPiece
    ? `<label>Size, colour and material<select data-apparel-variant aria-label="Choose ${escapeHtml(product.name)} variant" ${unavailable ? 'disabled' : ''}>${variants.map((variant) => `<option value="${escapeHtml(variant.id)}" data-price="${Number(variant.priceInRupees)}" data-stock="${Number(variant.availableQuantity) || 0}" ${variant === initialVariant ? 'selected' : ''} ${Number(variant.availableQuantity) < 1 ? 'disabled' : ''}>${escapeHtml([variant.size, variant.color, variant.material].join(' · '))}${Number(variant.availableQuantity) < 1 ? ' · Out of stock' : ''}</option>`).join('')}</select></label><label>Quantity<input data-piece-count type="number" min="1" step="1" value="1" max="${initialVariant?.availableQuantity || 1}" ${unavailable ? 'disabled' : ''}></label><button class="btn primary" type="button" data-add="${escapeHtml(product.sku)}" ${unavailable ? 'disabled' : ''}>${unavailable ? 'Unavailable' : 'Add to Cart'}</button><button class="btn secondary" type="button" data-buy="${escapeHtml(product.sku)}" ${unavailable ? 'disabled' : ''}>Buy Now</button>`
    : `<label>Pack size<select data-detail-weight ${unavailable ? 'disabled' : ''}>${packSizes.map((packSize) => `<option value="${packSize}" ${packSize === initialPackSize ? 'selected' : ''} ${stock < packSize ? 'disabled' : ''}>${formatPackSize(packSize)} — ₹${(unitPrice * packSize).toFixed(2)}</option>`).join('')}</select></label><label>Number of packs<input data-detail-pack-count type="number" min="1" step="1" value="1" max="${maxPacks}" ${unavailable ? 'disabled' : ''}></label><button class="btn primary" type="button" data-add="${escapeHtml(product.sku)}" ${unavailable ? 'disabled' : ''}>${unavailable ? 'Unavailable' : 'Add to Cart'}</button><button class="btn secondary" type="button" data-buy="${escapeHtml(product.sku)}" ${unavailable ? 'disabled' : ''}>Buy Now</button>`
  const reviews = state.productReviews[sku]
  const reviewList = (reviews?.reviews || []).map((review) => `<article class="product-review-card"><p class="product-review-stars" aria-label="${review.rating} out of 5 stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</p><h3>${escapeHtml(review.title || 'Verified customer')}</h3><p>${escapeHtml(review.comment)}</p><small>${escapeHtml(review.displayName)} · Verified order</small></article>`).join('')
  const relatedProducts = allProducts.filter((item) => item.categorySlug === product.categorySlug && item.sku !== sku).slice(0, 3)
  const details = [
    ['Origin', product.origin],
    ['Ingredients', product.ingredients],
    ['Nutrition', product.nutrition],
    ['Storage', product.storageInstructions],
    ['Shipping', product.shippingInfo || '₹49 delivery charge per order; delivery area and timing are confirmed for your address.'],
    ['Returns', product.returnPolicy],
  ].filter(([, value]) => value).map(([label, value]) => `<li><strong>${label}:</strong> ${escapeHtml(value)}</li>`).join('')
  const ratingSummary = reviews?.error ? 'Reviews are temporarily unavailable' : reviews?.count ? `${reviews.average.toFixed(1)} out of 5 · ${reviews.count} verified ${reviews.count === 1 ? 'review' : 'reviews'}` : 'No approved reviews yet'
  const reviewEmpty = reviews?.error
    ? '<p class="catalog-empty">Reviews could not be loaded. Please try again later.</p>'
    : '<p class="catalog-empty">No approved reviews yet. Verified customers can leave feedback below.</p>'
  return `<div class="product-detail-layout"><section class="product-detail-main"><div class="product-detail-gallery"><img id="product-detail-image" src="${escapeHtml(images[0])}" alt="${escapeHtml(product.name)}" fetchpriority="high"><div class="product-detail-thumbnails">${images.map((image, index) => `<button type="button" data-product-image-choice="${escapeHtml(image)}" aria-label="Show product photo ${index + 1}"><img src="${escapeHtml(image)}" alt="" loading="lazy"></button>`).join('')}</div></div><div class="product-detail-copy"><p class="eyebrow">${escapeHtml(product.categoryName)}</p><h1>${escapeHtml(product.name)}</h1><p class="product-detail-rating">${escapeHtml(ratingSummary)}</p><p class="product-detail-description">${escapeHtml(product.info)}</p><p class="product-detail-price" data-detail-price>${escapeHtml(productPrice)}</p><p class="product-detail-stock" data-detail-stock>${escapeHtml(productStock)}</p><div class="product-detail-purchase" data-product-detail data-sku="${escapeHtml(product.sku)}">${purchaseControls}<button class="btn secondary" type="button" data-wishlist="${escapeHtml(product.sku)}" aria-pressed="${state.wishlistSkus.includes(product.sku)}">${state.wishlistSkus.includes(product.sku) ? '♥ Saved to Wishlist' : '♡ Add to Wishlist'}</button><a class="btn secondary" href="${whatsappLink(`Hello PahadiKiltu, I would like to ask about ${product.name}.`)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div>${details ? `<section class="product-detail-facts"><h2>Product details</h2><ul>${details}</ul></section>` : ''}</div></section><section class="product-reviews-section"><div class="product-section-heading"><div><p class="eyebrow">Verified customer feedback</p><h2>Ratings &amp; Reviews</h2><p>${escapeHtml(ratingSummary)}</p></div></div>${reviewList || reviewEmpty}<details class="product-review-form-details"><summary>Write a review</summary><p>Use your order number and checkout phone number to verify your purchase. Reviews appear after store approval.</p><form class="contact-form" id="product-review-form" data-review-sku="${escapeHtml(product.sku)}"><label>Display name<input name="displayName" maxlength="60" required></label><label>Order number<input name="orderId" maxlength="40" required></label><label>Checkout phone number<input name="phone" type="tel" maxlength="30" required></label><label>Rating<select name="rating" required><option value="5">5 — Excellent</option><option value="4">4 — Good</option><option value="3">3 — Okay</option><option value="2">2 — Poor</option><option value="1">1 — Very poor</option></select></label><label>Review title<input name="title" maxlength="100" required></label><label>Your review<textarea name="comment" rows="4" maxlength="1000" required></textarea></label><button type="submit" class="btn primary">Submit for approval</button></form></details></section>${relatedProducts.length ? `<section class="related-products-section"><div class="product-section-heading"><div><p class="eyebrow">You may also like</p><h2>Related products</h2></div></div><div class="catalog-product-grid">${relatedProducts.map(productCard).join('')}</div></section>` : ''}</div>`
}

function wishlistPage() {
  const savedProducts = allProducts.filter((product) => state.wishlistSkus.includes(product.sku))
  return `<div class="products-layout"><section class="page-card section-block"><p class="eyebrow">Saved for later</p><h1>Your Wishlist</h1><p>Your wishlist is saved on this device. You can add saved items to your cart whenever you are ready.</p></section>${savedProducts.length ? `<section class="catalog-product-grid">${savedProducts.map(productCard).join('')}</section>` : `<section class="page-card section-block"><p>Your wishlist is empty.</p>${link('/products', 'Browse products', 'btn primary')}</section>`}</div>`
}

function orderProgressMarkup(status) {
  const stages = [
    ['received', 'Order received'],
    ['confirmed', 'Order confirmed'],
    ['processing', 'Processing'],
    ['shipped', 'Shipped'],
    ['out_for_delivery', 'Out for delivery'],
    ['delivered', 'Delivered'],
  ]
  const legacyStatus = status === 'packed' ? 'processing' : status
  const currentIndex = Math.max(0, stages.findIndex(([value]) => value === legacyStatus))
  return `<ol class="order-progress" aria-label="Order progress">${stages.map(([, label], index) => `<li class="${index < currentIndex ? 'is-complete' : index === currentIndex ? 'is-current' : ''}" ${index === currentIndex ? 'aria-current="step"' : ''}><span aria-hidden="true">${index < currentIndex ? '✓' : index + 1}</span>${label}</li>`).join('')}</ol>`
}

function accountPage() {
  const tracked = state.trackedOrder
    ? `<article class="tracked-order-card"><h2>Order ${escapeHtml(state.trackedOrder.orderId)}</h2><p><strong>Status:</strong> ${escapeHtml(state.trackedOrder.fulfillmentStatus.replaceAll('_', ' '))}</p><p><strong>Payment:</strong> ${escapeHtml(state.trackedOrder.paymentStatus)}</p><p><strong>Placed:</strong> ${escapeHtml(state.trackedOrder.createdAt)}</p>${state.trackedOrder.trackingReference ? `<p><strong>Tracking reference:</strong> ${escapeHtml(state.trackedOrder.trackingReference)}</p>` : ''}${orderProgressMarkup(state.trackedOrder.fulfillmentStatus)}<ul>${state.trackedOrder.items.map((item) => `<li>${escapeHtml(item.name)}${item.variantLabel ? ` — ${escapeHtml(item.variantLabel)}` : ''} — ${formatQuantity(item.quantity, item.unit)}</li>`).join('')}</ul></article>`
    : ''
  return `<div class="account-page-layout"><section class="page-card section-block"><p class="eyebrow">My Account</p><h1>Track an order</h1><p>No customer sign-in is required. Order status is looked up from the store using the order number and checkout phone number.</p><form class="contact-form" id="track-order-form"><label>Order number<input name="orderId" required maxlength="40" autocomplete="off"></label><label>Checkout phone number<input name="phone" type="tel" required maxlength="30" autocomplete="tel"></label><button type="submit" class="btn primary">Track order</button></form><p id="track-order-error" class="form-error" role="alert" hidden></p>${tracked}</section></div>`
}

async function loadProductReviews(sku) {
  state.productReviews[sku] = { loaded: true, count: 0, average: 0, reviews: [] }
  try {
    const response = await fetch(`${API_BASE_URL}/api/reviews/${encodeURIComponent(sku)}`)
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Product reviews could not be loaded.')
    state.productReviews[sku] = { ...result, loaded: true }
    if (window.location.pathname === `/product/${encodeURIComponent(sku)}`) render()
  } catch (error) {
    state.productReviews[sku] = { loaded: true, error: true, count: 0, average: 0, reviews: [] }
    console.error('Product reviews could not be loaded:', error)
    if (window.location.pathname === `/product/${encodeURIComponent(sku)}`) render()
  }
}

let reviewSummaryPromise

function loadReviewSummaries() {
  if (reviewSummaryPromise) return reviewSummaryPromise
  reviewSummaryPromise = (async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/reviews`)
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Product ratings could not be loaded.')
      for (const product of allProducts) {
        const summary = result.summaries?.[product.sku] || { count: 0, average: 0 }
        state.productReviews[product.sku] = { ...state.productReviews[product.sku], ...summary, loaded: true }
      }
      if (['/', '/products', '/wishlist'].includes(window.location.pathname)) render()
    } catch (error) {
      console.error('Product ratings could not be loaded:', error)
      for (const product of allProducts) {
        state.productReviews[product.sku] = { loaded: true, error: true, count: 0, average: 0, reviews: [] }
      }
      if (['/', '/products', '/wishlist'].includes(window.location.pathname)) render()
    }
  })()
  return reviewSummaryPromise
}

function updatePageMetadata(path) {
  const product = path.startsWith('/product/')
    ? allProducts.find((item) => item.sku === decodeURIComponent(path.slice('/product/'.length)))
    : null
  const title = product ? `${product.name} | ${state.siteContent?.brandName || 'PahadiKiltu'}` : `${path === '/products' ? 'Shop Products' : path === '/account' ? 'My Account' : state.siteContent?.brandName || 'PahadiKiltu'}`
  const description = product?.info || 'Discover Himachali produce, traditional food and products inspired by the Himalayas at PahadiKiltu.'
  document.title = title
  let descriptionMeta = document.querySelector('meta[name="description"]')
  if (!descriptionMeta) {
    descriptionMeta = document.createElement('meta')
    descriptionMeta.name = 'description'
    document.head.append(descriptionMeta)
  }
  descriptionMeta.content = description
}

const checkoutFieldNames = ['name', 'phone', 'email', 'pincode', 'house', 'locality', 'landmark', 'city', 'district', 'state', 'instructions']

function validateDeliveryCustomer(customer) {
  customer = Object.fromEntries(checkoutFieldNames.map((name) => [name, String(customer[name] || '')]))
  const errors = {}
  const validNameCharacters = /^[\p{L}\p{M}][\p{L}\p{M}.'’ -]*$/u
  if (!customer.name || customer.name.length < 2 || !validNameCharacters.test(customer.name)) {
    errors.name = 'Enter a valid name using letters and common punctuation.'
  }
  if (!/^[6-9]\d{9}$/.test(customer.phone || '')) errors.phone = 'Please enter a valid 10-digit mobile number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email || '')) errors.email = 'Please enter a valid email address.'
  if (!/^\d{6}$/.test(customer.pincode || '')) errors.pincode = 'PIN code must contain exactly 6 digits.'
  for (const [field, label] of [
    ['house', 'house / building / flat number'],
    ['locality', 'street / locality / village'],
    ['city', 'city / town'],
    ['district', 'district'],
    ['state', 'state'],
  ]) {
    if (!customer[field]) errors[field] = `Please enter your ${label}.`
  }
  if (customer.name.length > 120) errors.name = 'Name must be 120 characters or fewer.'
  if (customer.email.length > 254) errors.email = 'Email address must be 254 characters or fewer.'
  if (customer.house.length > 100) errors.house = 'House / building / flat number must be 100 characters or fewer.'
  if (customer.locality.length > 150) errors.locality = 'Street / locality / village must be 150 characters or fewer.'
  if (customer.landmark.length > 120) errors.landmark = 'Landmark must be 120 characters or fewer.'
  if (customer.city.length > 100) errors.city = 'City / town must be 100 characters or fewer.'
  if (customer.district.length > 100) errors.district = 'District must be 100 characters or fewer.'
  if (customer.state.length > 80) errors.state = 'State must be 80 characters or fewer.'
  if (customer.instructions.length > 500) errors.instructions = 'Delivery instructions must be 500 characters or fewer.'
  return errors
}

function checkoutFieldMarkup(name, label, { type = 'text', autocomplete = 'off', optional = false, hint = '' } = {}) {
  const value = escapeHtml(state.checkoutCustomer[name] || '')
  const error = state.checkoutErrors[name] || ''
  const touched = state.checkoutFieldTouched[name]
  const valid = touched && !error && Boolean(value.trim())
  const isTextarea = name === 'instructions'
  const control = isTextarea
    ? `<textarea id="checkout-${name}" name="${name}" rows="3" maxlength="500" autocomplete="${autocomplete}" aria-describedby="checkout-${name}-error">${value}</textarea>`
    : `<input id="checkout-${name}" name="${name}" type="${type}" value="${value}" autocomplete="${autocomplete}" ${name === 'phone' || name === 'pincode' ? 'inputmode="numeric"' : ''} ${name === 'email' ? 'maxlength="254"' : ''} ${name === 'name' ? 'maxlength="120"' : ''} ${optional ? '' : 'required'} aria-describedby="checkout-${name}-error">`
  return `<label class="checkout-field${error && touched ? ' has-error' : ''}${valid ? ' is-valid' : ''}" for="checkout-${name}"><span class="checkout-field-heading">${label}${optional ? ' (optional)' : ' *'}<span class="field-valid-indicator" data-field-valid="${name}" ${valid ? '' : 'hidden'} aria-label="Valid">✓</span></span>${hint ? `<small>${hint}</small>` : ''}${control.replace('aria-describedby=', `aria-invalid="${error && touched ? 'true' : 'false'}" aria-describedby=`)}<small class="checkout-field-error" data-field-error="${name}" id="checkout-${name}-error" role="alert" ${error && touched ? '' : 'hidden'}>${escapeHtml(error)}</small></label>`
}

function readCheckoutCustomer(form) {
  const formData = new FormData(form)
  const customer = {}
  for (const name of checkoutFieldNames) {
    customer[name] = String(formData.get(name) || '').replace(/\s+/g, ' ').trim()
  }
  customer.phone = customer.phone.replace(/\D/g, '')
  customer.pincode = customer.pincode.replace(/\D/g, '')
  return customer
}

function refreshCheckoutField(form, name) {
  const field = form.elements.namedItem(name)
  if (!field) return
  const error = validateDeliveryCustomer(state.checkoutCustomer)[name] || ''
  const showError = Boolean(state.checkoutFieldTouched[name] && error)
  const wrapper = field.closest('.checkout-field')
  const errorElement = form.querySelector(`[data-field-error="${name}"]`)
  const validIndicator = form.querySelector(`[data-field-valid="${name}"]`)
  const isValid = Boolean(state.checkoutFieldTouched[name] && !error && String(field.value).trim())
  wrapper?.classList.toggle('has-error', showError)
  wrapper?.classList.toggle('is-valid', isValid)
  field.setAttribute('aria-invalid', String(showError))
  if (errorElement) {
    errorElement.textContent = error
    errorElement.hidden = !showError
  }
  if (validIndicator) validIndicator.hidden = !isValid
  state.checkoutErrors[name] = error
}

function validateCheckoutForm(form, touchAll = false) {
  state.checkoutCustomer = readCheckoutCustomer(form)
  const errors = validateDeliveryCustomer(state.checkoutCustomer)
  if (touchAll) {
    for (const name of checkoutFieldNames) state.checkoutFieldTouched[name] = true
  }
  for (const name of checkoutFieldNames) refreshCheckoutField(form, name)
  return errors
}

let pincodeCheckSequence = 0
let lastCheckedPincode = ''

async function checkCheckoutPincode(pincode) {
  if (!/^\d{6}$/.test(pincode) || pincode === lastCheckedPincode) return
  lastCheckedPincode = pincode
  const sequence = ++pincodeCheckSequence
  const message = document.querySelector('#checkout-serviceability')
  if (!message) return
  message.textContent = 'Checking delivery availability…'
  message.dataset.status = 'checking'
  try {
    const url = new URL(`${API_BASE_URL}/api/orders/serviceability`, window.location.origin)
    url.searchParams.set('pincode', pincode)
    const response = await fetch(url)
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Delivery availability could not be checked.')
    if (sequence !== pincodeCheckSequence || state.checkoutCustomer.pincode !== pincode) return
    state.checkoutServiceability = result
    message.textContent = result.message
    message.dataset.status = result.status
  } catch (error) {
    if (sequence !== pincodeCheckSequence) return
    lastCheckedPincode = ''
    state.checkoutServiceability = { status: 'unverified', message: error.message }
    message.textContent = `${error.message} You can still continue; the store will confirm delivery.`
    message.dataset.status = 'unverified'
  }
}

function cartPage() {
  const { subtotal, shipping, gst, total } = cartTotals()
  const items = state.cartItems.length ? `<div class="cart-item-list">${state.cartItems.map((item) => {
    const product = allProducts.find((entry) => entry.sku === item.sku)
    const variant = item.variantId ? product?.variants?.find((entry) => entry.id === item.variantId) : null
    const isPiece = item.unit === 'piece'
    const stock = Number(isPiece ? variant?.availableQuantity : product?.availableQuantity) || 0
    const step = isPiece ? 1 : purchaseStepFor(product || item)
    const packLabel = step === 0.25 ? '250 gram pack' : step === 1 ? '1 kg pack' : '500 gram pack'
    const unavailable = !product || product.isAvailable === false
    return `<article class="cart-item-card"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"><div class="cart-item-content"><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.categoryName)}</p>${item.variantLabel ? `<p>Size · colour · material: ${escapeHtml(item.variantLabel)}</p>` : ''}<p class="item-price">${escapeHtml(item.price)}</p><p>${unavailable ? 'Currently unavailable' : `${formatQuantity(stock, item.unit)} currently available`}</p><p>Line total: ₹${(Number(item.priceNumber) * Number(item.quantity)).toFixed(2)}</p><div class="qty-controls"><button type="button" aria-label="Remove one ${isPiece ? 'item' : packLabel} of ${escapeHtml(item.name)}" data-decrease="${escapeHtml(item.id)}">−</button><span>${formatQuantity(item.quantity, item.unit)}</span><button type="button" aria-label="Add one ${isPiece ? 'item' : packLabel} of ${escapeHtml(item.name)}" data-increase="${escapeHtml(item.id)}" ${unavailable || item.quantity + step > stock || item.quantity + step > 99 ? 'disabled' : ''}>+</button></div></div><button type="button" class="remove-btn" data-remove="${escapeHtml(item.id)}">Remove</button></article>`
  }).join('')}</div><div class="bill-breakdown"><p><span>Subtotal</span><span>₹${subtotal.toFixed(2)}</span></p><p><span>Delivery charge</span><span>₹${shipping.toFixed(2)}</span></p><p><span>GST (5%)</span><span>₹${gst.toFixed(2)}</span></p><p class="cart-total"><span>Total</span><span>₹${total.toFixed(2)}</span></p><p class="delivery-estimate">Delivery timing and service area are confirmed for your address.</p></div>` : '<p>Your cart is empty. Add products to place an order.</p>'
  const exceedsStock = state.cartItems.some((item) => {
    const product = allProducts.find((entry) => entry.sku === item.sku)
    const stock = item.variantId
      ? Number(product?.variants?.find((variant) => variant.id === item.variantId)?.availableQuantity) || 0
      : Number(product?.availableQuantity) || 0
    const step = item.unit === 'piece' ? 1 : purchaseStepFor(product || item)
    return !product || product.isAvailable === false || item.quantity > stock || item.quantity > 99
      || Math.abs(Math.round(item.quantity / step) * step - item.quantity) > 1e-8
  })
  const currentStep = state.checkoutStep
  const stepIndicator = `<ol class="checkout-step-indicator" aria-label="Checkout progress">${['Review your order', 'Delivery information', 'Payment and confirmation'].map((label, index) => `<li class="${currentStep === index + 1 ? 'is-current' : currentStep > index + 1 ? 'is-complete' : ''}" ${currentStep === index + 1 ? 'aria-current="step"' : ''}><span>${index + 1}</span>${label}</li>`).join('')}</ol>`
  const summary = `<div class="checkout-order-summary"><h3>Order summary</h3>${state.cartItems.map((item) => `<p><span>${escapeHtml(item.name)}${item.variantLabel ? ` — ${escapeHtml(item.variantLabel)}` : ''} × ${formatQuantity(item.quantity, item.unit)}</span><strong>₹${(Number(item.priceNumber) * Number(item.quantity)).toFixed(2)}</strong></p>`).join('')}<div class="bill-breakdown"><p><span>Subtotal</span><span>₹${subtotal.toFixed(2)}</span></p><p><span>Delivery charge</span><span>₹${shipping.toFixed(2)}</span></p><p><span>GST (5%)</span><span>₹${gst.toFixed(2)}</span></p><p class="cart-total"><span>Total payable</span><span>₹${total.toFixed(2)}</span></p></div></div>`
  const paymentMethod = state.checkoutPaymentMethod === 'upi' ? 'upi' : 'cod'
  return `<div class="products-layout checkout-layout"><section class="page-card section-block"><h1>Your Cart</h1><p class="checkout-delivery-note">Delivery: ₹49 per order, plus 5% GST. Choose Cash on Delivery or pay securely with UPI through Razorpay.</p>${stepIndicator}<form class="contact-form checkout-form" id="order-form" novalidate>
    <section class="checkout-step-panel" data-checkout-step-panel="1" ${currentStep !== 1 ? 'hidden' : ''}><h2>Review your order</h2>${items}${exceedsStock ? '<p class="form-error" role="alert">Some products are unavailable or your cart quantity exceeds current stock. Update or remove products before continuing.</p>' : ''}<button type="button" class="btn primary" data-checkout-next="2" ${state.cartItems.length && !exceedsStock ? '' : 'disabled'}>Continue to delivery</button></section>
    <section class="checkout-step-panel" data-checkout-step-panel="2" ${currentStep !== 2 ? 'hidden' : ''}><h2>Delivery information</h2><p class="checkout-address-note">Village, post office, locality, and landmark details are welcome.</p><div class="checkout-fields">${checkoutFieldMarkup('name', 'Full name', { autocomplete: 'name' })}${checkoutFieldMarkup('phone', 'Mobile number', { type: 'tel', autocomplete: 'tel', hint: 'Enter a 10-digit Indian mobile number.' })}${checkoutFieldMarkup('email', 'Email address', { type: 'email', autocomplete: 'email', hint: 'Order confirmations are emailed when the store email service is configured.' })}${checkoutFieldMarkup('pincode', 'PIN code', { autocomplete: 'postal-code', hint: 'We will check delivery availability for this PIN code.' })}<p id="checkout-serviceability" class="checkout-serviceability" role="status" data-status="${escapeHtml(state.checkoutServiceability?.status || 'unverified')}">${escapeHtml(state.checkoutServiceability?.message || 'Enter a six-digit PIN code to check delivery availability. If coverage is not configured, we will confirm it after the order.')}</p>${checkoutFieldMarkup('house', 'House / building / flat number', { autocomplete: 'address-line1' })}${checkoutFieldMarkup('locality', 'Street / locality / village', { autocomplete: 'address-line2' })}${checkoutFieldMarkup('landmark', 'Landmark', { optional: true })}${checkoutFieldMarkup('city', 'City / town', { autocomplete: 'address-level2' })}${checkoutFieldMarkup('district', 'District')}${checkoutFieldMarkup('state', 'State', { autocomplete: 'address-level1' })}${checkoutFieldMarkup('instructions', 'Delivery instructions', { optional: true })}</div><div class="checkout-navigation"><button type="button" class="btn secondary" data-checkout-back="1">Back to review</button><button type="button" class="btn primary" data-checkout-next="3">Continue to payment</button></div></section>
    <section class="checkout-step-panel" data-checkout-step-panel="3" ${currentStep !== 3 ? 'hidden' : ''}><h2>Payment and confirmation</h2>${summary}<fieldset class="payment-method-options"><legend>Payment method</legend><label><input name="paymentMethod" type="radio" value="cod" ${paymentMethod === 'cod' ? 'checked' : ''}> Cash on Delivery</label><label><input name="paymentMethod" type="radio" value="upi" ${paymentMethod === 'upi' ? 'checked' : ''}> UPI through Razorpay</label></fieldset><div class="checkout-navigation"><button type="button" class="btn secondary" data-checkout-back="2">Back to delivery</button><button type="submit" class="btn primary" ${state.cartItems.length && !exceedsStock ? '' : 'disabled'}>${paymentMethod === 'upi' ? 'Place order & pay with UPI' : 'Place COD order'}</button></div></section>
    </form>${exceedsStock && currentStep !== 1 ? '<p class="form-error" role="alert">Some products are unavailable or your cart quantity exceeds current stock. Return to your cart and update it.</p>' : ''}<p class="form-success" id="order-success" hidden></p><p>Track a placed order from My Account using its order number and checkout phone.</p></section></div>`
}

function contactPage() {
  const content = state.siteContent?.contact || {}
  const email = content.email || 'hello@pahadikiltu.com'
  const phone = content.phone || '7018777497'
  const address = content.address || 'Karal, Kotkhai, Shimla, Himachal Pradesh'
  return `<section class="page-card section-block contact-page"><h1>${escapeHtml(content.title || 'Contact Us')}</h1><div class="contact-details"><p>Email: <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p><p>Phone: <a href="tel:+91${escapeHtml(phone)}">${escapeHtml(phone)}</a></p><p>WhatsApp: <a class="btn primary whatsapp-link" href="${whatsappLink('Hello PahadiKiltu, I would like to get in touch.')}" target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a></p><p>Address: ${escapeHtml(address)}</p></div><form class="contact-form" id="contact-form"><label for="name">Name</label><input id="name" name="name" required><label for="email">Email</label><input id="email" name="email" type="email" required><label for="message">Message</label><textarea id="message" name="message" rows="4" required></textarea><button type="submit">Send Message</button></form><p class="form-success" id="contact-success" hidden>Thank you for contacting PahadiKiltu. We will reach out soon.</p><p class="form-error" id="contact-error" role="alert" hidden></p></section>${renderCmsPageSections('contact')}`
}

function adminBlogStoryRow(story = {}) {
  return `<article class="admin-blog-story-row" data-blog-story-row><div class="admin-content-grid"><label>Story title<input name="blogStoryTitle" value="${escapeHtml(story.title || '')}" maxlength="160" placeholder="Story title"></label><label>Image description<input name="blogStoryImageAlt" value="${escapeHtml(story.imageAlt || '')}" maxlength="200" placeholder="Describe the photo"></label><label class="admin-content-full">Story summary<textarea name="blogStoryDescription" rows="3" maxlength="2000" placeholder="Write the story summary">${escapeHtml(story.description || '')}</textarea></label><label class="admin-content-full">Image URL<input name="blogStoryImage" value="${escapeHtml(story.image || '')}" maxlength="2000" placeholder="https://..."></label></div><div class="admin-blog-story-actions"><button type="button" class="btn secondary" data-blog-story-up aria-label="Move story up">Move up</button><button type="button" class="btn secondary" data-blog-story-down aria-label="Move story down">Move down</button><button type="button" class="remove-btn" data-blog-story-remove>Remove story</button></div></article>`
}

function adminPageMediaRow(item = {}) {
  const kind = item.kind === 'video' ? 'video' : 'photo'
  const uploadedUrl = item.mediaId ? `/api/media/${item.mediaId}` : ''
  return `<article class="admin-page-media-row" data-page-media-row data-media-item-id="${escapeHtml(item.id || '')}" data-uploaded-url="${escapeHtml(uploadedUrl)}"><div class="admin-content-grid"><label>Media type<select name="pageMediaKind"><option value="photo" ${kind === 'photo' ? 'selected' : ''}>Photo</option><option value="video" ${kind === 'video' ? 'selected' : ''}>Video</option></select></label><label>Title<input name="pageMediaTitle" value="${escapeHtml(item.title || '')}" maxlength="160" placeholder="Media title"></label><label>Small label<input name="pageMediaLabel" value="${escapeHtml(item.label || '')}" maxlength="80" placeholder="Optional label"></label><label>Alt text<input name="pageMediaAlt" value="${escapeHtml(item.alt || '')}" maxlength="200" placeholder="Describe the media"></label><label class="admin-content-full">Description<textarea name="pageMediaDescription" rows="2" maxlength="1000" placeholder="Optional description">${escapeHtml(item.description || '')}</textarea></label><label class="admin-content-full">Media URL<input name="pageMediaUrl" value="${escapeHtml(item.src || '')}" maxlength="2000" placeholder="Upload a file or paste a URL"></label><label class="admin-content-full">Video poster image URL<input name="pageMediaPoster" value="${escapeHtml(item.poster || '')}" maxlength="2000" placeholder="Optional poster image URL"></label><input type="hidden" name="pageMediaId" value="${escapeHtml(item.mediaId || '')}"><input type="hidden" name="pageMediaMimeType" value="${escapeHtml(item.mimeType || '')}"><label class="admin-file-label admin-content-full">Upload or replace file (photo up to 2 MB; MP4/WebM video up to 4 MB)<input name="pageMediaFile" type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm" data-page-media-upload></label></div><div class="admin-blog-story-actions"><button type="button" class="btn secondary" data-page-media-up aria-label="Move media up">Move up</button><button type="button" class="btn secondary" data-page-media-down aria-label="Move media down">Move down</button><button type="button" class="remove-btn" data-page-media-remove>Remove media</button></div></article>`
}

function adminPageSectionRow(section = {}) {
  const type = section.type === 'gallery' ? 'gallery' : 'text'
  const items = (section.items || []).map((item) => adminPageMediaRow(item)).join('')
  return `<article class="admin-page-section-row" data-page-section-row data-section-id="${escapeHtml(section.id || '')}"><div class="admin-content-grid"><label>Section type<select name="pageSectionType"><option value="text" ${type === 'text' ? 'selected' : ''}>Text section</option><option value="gallery" ${type === 'gallery' ? 'selected' : ''}>Photo and video gallery</option></select></label><label>Eyebrow<input name="pageSectionEyebrow" value="${escapeHtml(section.eyebrow || '')}" maxlength="100"></label><label class="admin-content-full">Section heading<input name="pageSectionHeading" value="${escapeHtml(section.heading || '')}" maxlength="160" required></label><label class="admin-content-full" data-page-section-text ${type === 'gallery' ? 'hidden' : ''}>Text (separate paragraphs with new lines)<textarea name="pageSectionText" rows="4" maxlength="3000">${escapeHtml(section.text || '')}</textarea></label></div><div data-page-section-gallery ${type !== 'gallery' ? 'hidden' : ''}><h4>Gallery items</h4><div data-page-media-list>${items}</div><button type="button" class="btn secondary" data-add-page-media>Add photo or video</button></div><div class="admin-blog-story-actions"><button type="button" class="btn secondary" data-page-section-up aria-label="Move section up">Move up</button><button type="button" class="btn secondary" data-page-section-down aria-label="Move section down">Move down</button><button type="button" class="remove-btn" data-page-section-remove>Remove section</button></div></article>`
}

function adminPageSectionsEditor(pageKey, content) {
  const sections = content?.pages?.[pageKey]?.sections ?? defaultPageSections[pageKey] ?? []
  return `<div class="admin-page-sections-editor"><h4>Page sections</h4><p>Add, edit, remove, and reorder text sections or media galleries for this page. Changes appear on the storefront after saving.</p><div data-page-section-list="${pageKey}">${sections.map((section) => adminPageSectionRow(section)).join('')}</div><button type="button" class="btn secondary" data-add-page-section="${pageKey}">Add page section</button></div>`
}

function adminAboutHighlightRow(item = {}) {
  return `<article class="admin-about-highlight-row" data-about-highlight-row><div class="admin-content-grid"><label>Highlight title<input name="aboutHighlightTitle" value="${escapeHtml(item.title || '')}" maxlength="120"></label><label class="admin-content-full">Description<textarea name="aboutHighlightDescription" rows="2" maxlength="500">${escapeHtml(item.description || '')}</textarea></label><label class="admin-content-full">Default photo URL<input name="aboutHighlightFallback" value="${escapeHtml(item.fallback || '')}" maxlength="2000"></label><input type="hidden" name="aboutHighlightImageTarget" value="${escapeHtml(item.imageTarget || '')}"></div><div class="admin-blog-story-actions"><button type="button" class="btn secondary" data-about-highlight-up>Move up</button><button type="button" class="btn secondary" data-about-highlight-down>Move down</button><button type="button" class="remove-btn" data-about-highlight-remove>Remove highlight</button></div></article>`
}

function adminPage() {
  if (!state.admin) {
    return `<section class="page-card section-block auth-page"><p class="eyebrow">Store management</p><h1>Admin login</h1><p>Sign in with the store admin account to manage product details and images.</p><form class="contact-form" id="admin-login-form"><label for="admin-email">Admin email</label><input id="admin-email" name="email" type="email" value="rosey232chauhan@gmail.com" autocomplete="username" required><label for="admin-password">Password</label><input id="admin-password" name="password" type="password" autocomplete="current-password" required><button type="submit">Sign in</button></form></section>`
  }

  const activeTab = ['products', 'images', 'photos', 'orders', 'content'].includes(state.adminTab) ? state.adminTab : 'products'
  const imageType = (target) => target.startsWith('category:') ? 'category' : 'storefront'
  const storefrontImageCards = state.adminImages
    .filter((entry) => !entry.target.startsWith('product:'))
    .map((entry) => `<article class="admin-image-card" data-admin-image-card data-image-type="${imageType(entry.target)}" data-image-search="${escapeHtml(entry.label.toLowerCase())}"><img src="${escapeHtml(entry.image)}" alt="${escapeHtml(entry.label)}" loading="lazy"><div><p class="admin-card-eyebrow">${entry.target.startsWith('category:') ? 'Category' : 'Storefront'}</p><h3>${escapeHtml(entry.label)}</h3><p>${entry.customized ? 'Custom image' : 'Default image'}</p><form class="admin-image-upload-form" data-admin-image-form data-target="${escapeHtml(entry.target)}"><label class="admin-file-label">Choose a new photo<input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required></label><button type="submit" class="btn secondary">Upload photo</button></form>${entry.customized ? `<button type="button" class="remove-btn" data-admin-image-delete="${escapeHtml(entry.target)}">Restore default image</button>` : ''}</div></article>`).join('')
  const productCards = state.adminProducts.map((product) => {
    const imageTarget = `product:${product.sku}`
    const managedImage = state.adminImages.find((entry) => entry.target === imageTarget)
    const image = managedImage?.image || product.image
    return `<article class="admin-product-card" data-admin-product-card data-product-search="${escapeHtml(`${product.name} ${product.categoryName}`.toLowerCase())}" data-product-category="${escapeHtml(product.categorySlug)}"><div class="admin-product-preview"><img src="${escapeHtml(image)}" alt="${escapeHtml(product.name)}" loading="lazy"><span>${product.isAvailable ? 'Available' : 'Currently unavailable'}</span></div><div class="admin-product-editor"><p class="admin-card-eyebrow">${escapeHtml(product.categoryName)}</p><h3>${escapeHtml(product.name)}</h3><form class="contact-form admin-product-form" data-admin-product-form data-sku="${escapeHtml(product.sku)}"><label>Product name<input name="name" value="${escapeHtml(product.name)}" maxlength="100" required></label><label>Description<textarea name="info" rows="3" maxlength="500" required>${escapeHtml(product.info)}</textarea></label><label>Price per kg (₹)<input name="priceInRupees" type="number" min="0.01" max="100000" step="0.01" value="${product.priceInRupees}" required></label><details class="admin-product-details"><summary>Origin, ingredients and product info</summary><div class="admin-content-grid"><label>Origin (only if verified)<input name="origin" value="${escapeHtml(product.origin || '')}" maxlength="120"></label><label class="admin-content-full">Ingredients<textarea name="ingredients" rows="2" maxlength="1000">${escapeHtml(product.ingredients || '')}</textarea></label><label class="admin-content-full">Nutrition<textarea name="nutrition" rows="2" maxlength="1000">${escapeHtml(product.nutrition || '')}</textarea></label><label>Storage instructions<input name="storageInstructions" value="${escapeHtml(product.storageInstructions || '')}" maxlength="500"></label><label>Shipping information<input name="shippingInfo" value="${escapeHtml(product.shippingInfo || '')}" maxlength="500"></label><label>Return/refund policy<input name="returnPolicy" value="${escapeHtml(product.returnPolicy || '')}" maxlength="500"></label><label class="admin-content-full">Additional product image URLs (one HTTPS URL per line, up to 8)<textarea name="galleryImages" rows="3" maxlength="16000">${escapeHtml((product.galleryImages || []).join('\n'))}</textarea></label></div></details><label class="admin-product-availability"><input name="isAvailable" type="checkbox" ${product.isAvailable ? 'checked' : ''}><span>Available for orders</span></label><button type="submit" class="btn primary">Save product changes</button></form><form class="admin-image-upload-form" data-admin-image-form data-target="${escapeHtml(imageTarget)}"><label class="admin-file-label">Change product photo<input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required></label><button type="submit" class="btn secondary">Upload photo</button></form>${managedImage?.customized ? `<button type="button" class="remove-btn" data-admin-image-delete="${escapeHtml(imageTarget)}">Restore default photo</button>` : ''}<button type="button" class="remove-btn admin-product-remove" data-admin-product-delete="${escapeHtml(product.sku)}">Remove product</button></div></article>`
  }).join('')
  const photoStoryCards = state.adminPhotoStories.map((story) => `<article class="admin-image-card"><img src="${escapeHtml(story.image)}" alt="${escapeHtml(story.title)}" loading="lazy"><div><h3>${escapeHtml(story.title)}</h3><p>${escapeHtml(story.label)}</p><button type="button" class="remove-btn" data-admin-photo-delete="${escapeHtml(story.id)}">Remove photo story</button></div></article>`).join('')
  const orderCards = state.adminOrders.map((order) => `<article class="admin-order-card"><div><p class="admin-card-eyebrow">${escapeHtml(order.createdAt || '')}</p><h3>${escapeHtml(order.orderId)} · ${escapeHtml(order.customerName)}</h3><p>${escapeHtml(order.phone)} · ${escapeHtml(order.email || '')}</p><p>${escapeHtml(order.address)}</p><p>PIN ${escapeHtml(order.pincode || 'unknown')} · Delivery ${escapeHtml(order.deliveryServiceability || 'unverified')}</p>${order.instructions ? `<p>Instructions: ${escapeHtml(order.instructions)}</p>` : ''}<ul>${order.items.map((item) => `<li>${escapeHtml(item.name)}${item.variantLabel ? ` — ${escapeHtml(item.variantLabel)}` : ''} (${formatQuantity(item.quantity, item.unit)}) · ₹${Number(item.lineTotal || 0).toFixed(2)}</li>`).join('')}</ul><p>${escapeHtml(order.paymentMethod)} · ${escapeHtml(order.paymentStatus)} · ₹${Number(order.total || 0).toFixed(2)}</p></div><form class="admin-order-form" data-admin-order-form data-order-id="${escapeHtml(order.orderId)}"><label>Fulfillment status<select name="fulfillmentStatus">${['received', 'confirmed', 'processing', 'packed', 'shipped', 'out_for_delivery', 'delivered'].map((status) => `<option value="${status}" ${status === order.fulfillmentStatus ? 'selected' : ''}>${status.replaceAll('_', ' ').replace(/^./, (letter) => letter.toUpperCase())}</option>`).join('')}</select></label><label>Tracking reference<input name="trackingReference" value="${escapeHtml(order.trackingReference)}" maxlength="100" placeholder="Optional"></label><button type="submit" class="btn secondary">Save status</button></form></article>`).join('')
  const reviewCards = state.adminReviews.map((review) => `<article class="admin-review-card"><p class="admin-card-eyebrow">${escapeHtml(review.sku)} · ${escapeHtml(review.orderId)}</p><h3>${escapeHtml(review.title)} · ${review.rating}/5</h3><p>${escapeHtml(review.comment)}</p><p>By ${escapeHtml(review.displayName)} · ${escapeHtml(review.createdAt)}</p><div class="admin-blog-story-actions"><button type="button" class="btn primary" data-admin-review-id="${escapeHtml(review.id)}" data-admin-review-approved="true">Approve</button><button type="button" class="remove-btn" data-admin-review-id="${escapeHtml(review.id)}" data-admin-review-approved="false">Reject</button></div></article>`).join('')
  const content = state.adminContent
  const storyContent = content?.story || defaultStoryContent
  const storyParagraphText = (field) => escapeHtml((storyContent[field] || []).join('\n'))
  const storyOfferingText = escapeHtml(storyContent.offerings.map((item) => `${item.title} | ${item.description}`).join('\n'))
  const storyEditor = `<details class="admin-page-editor"><summary>Our Story page</summary><p>Edit page copy and add extra sections. Replace story photos in the Website photos tab.</p><div class="admin-content-grid"><label>Page title<input name="storyTitle" value="${escapeHtml(storyContent.title)}" maxlength="160"></label><label>Subtitle<input name="storySubtitle" value="${escapeHtml(storyContent.subtitle)}" maxlength="240"></label><label class="admin-content-full">Opening paragraphs (one per line)<textarea name="storyIntroduction" rows="4" maxlength="4000">${storyParagraphText('introduction')}</textarea></label><label>Meaning section heading<input name="storyMeaningTitle" value="${escapeHtml(storyContent.meaningTitle)}" maxlength="120"></label><label class="admin-content-full">Meaning section paragraphs (one per line)<textarea name="storyMeaning" rows="4" maxlength="4000">${storyParagraphText('meaning')}</textarea></label><label>Products section heading<input name="storyOfferingsTitle" value="${escapeHtml(storyContent.offeringsTitle)}" maxlength="120"></label><label class="admin-content-full">Products introduction<textarea name="storyOfferingsIntroduction" rows="2" maxlength="1000">${escapeHtml(storyContent.offeringsIntroduction)}</textarea></label><label class="admin-content-full">Product highlights (one per line: Name | Description)<textarea name="storyOfferings" rows="6" maxlength="6000">${storyOfferingText}</textarea></label><label>Vision section heading<input name="storyVisionTitle" value="${escapeHtml(storyContent.visionTitle)}" maxlength="120"></label><label class="admin-content-full">Vision paragraphs (one per line)<textarea name="storyVision" rows="4" maxlength="4000">${storyParagraphText('vision')}</textarea></label><label>Closing section heading<input name="storyMoreTitle" value="${escapeHtml(storyContent.moreTitle)}" maxlength="120"></label><label class="admin-content-full">Closing paragraphs (one per line)<textarea name="storyMore" rows="4" maxlength="4000">${storyParagraphText('more')}</textarea></label><label>Closing line<input name="storyClosing" value="${escapeHtml(storyContent.closing)}" maxlength="240"></label><label>Brand tagline<input name="storyTagline" value="${escapeHtml(storyContent.tagline)}" maxlength="240"></label></div>${adminPageSectionsEditor('story', content)}</details>`
  const blogContent = content?.blog || defaultBlogContent
  const blogStoryRows = blogContent.stories.map((story) => adminBlogStoryRow(story)).join('')
  const blogEditor = `<details class="admin-page-editor"><summary>Blog page</summary><p>Edit the journal copy and its stories. Each story can be updated, reordered, added, or removed.</p><div class="admin-content-grid"><label>Page title<input name="blogTitle" value="${escapeHtml(blogContent.title)}" maxlength="160"></label><label>Subtitle<input name="blogSubtitle" value="${escapeHtml(blogContent.subtitle)}" maxlength="240"></label><label class="admin-content-full">Welcome line<input name="blogWelcome" value="${escapeHtml(blogContent.welcome)}" maxlength="500"></label><label class="admin-content-full">Introduction paragraphs (one per line)<textarea name="blogIntroduction" rows="4" maxlength="4000">${escapeHtml(blogContent.introduction.join('\n'))}</textarea></label><label>Highlighted line<input name="blogCallout" value="${escapeHtml(blogContent.callout)}" maxlength="240"></label><label>Stories section heading<input name="blogStoriesTitle" value="${escapeHtml(blogContent.storiesTitle)}" maxlength="120"></label></div><div id="admin-blog-stories">${blogStoryRows}</div><button type="button" class="btn secondary" id="admin-add-blog-story">Add story</button><h4>Our Promise</h4><div class="admin-content-grid"><label>Section heading<input name="blogPromiseTitle" value="${escapeHtml(blogContent.promiseTitle)}" maxlength="120"></label><label class="admin-content-full">Promise<textarea name="blogPromise" rows="4" maxlength="2000">${escapeHtml(blogContent.promise)}</textarea></label><label class="admin-content-full">Closing line<input name="blogClosing" value="${escapeHtml(blogContent.closing)}" maxlength="500"></label></div>${adminPageSectionsEditor('blog', content)}</details>`
  const farmContent = content?.farm || {}
  const farmEditor = `<details class="admin-page-editor"><summary>Farm Stories page</summary><p>Change the page introduction and manage every photo or video in its gallery.</p><div class="admin-content-grid"><label>Eyebrow<input name="farmEyebrow" value="${escapeHtml(farmContent.eyebrow || 'Field notes')}" maxlength="100"></label><label>Page title<input name="farmTitle" value="${escapeHtml(farmContent.title || 'Farm Stories')}" maxlength="160"></label><label class="admin-content-full">Introduction<textarea name="farmDescription" rows="3" maxlength="1000">${escapeHtml(farmContent.description || '')}</textarea></label><label>Shop button label<input name="farmShopLabel" value="${escapeHtml(farmContent.shopLabel || '')}" maxlength="80"></label></div>${adminPageSectionsEditor('farm', content)}</details>`
  const aboutHighlights = (content?.about?.highlights || []).map((item) => adminAboutHighlightRow(item)).join('')
  const aboutHighlightsEditor = `<h4>About page highlights</h4><div id="admin-about-highlights">${aboutHighlights}</div><button type="button" class="btn secondary" id="admin-add-about-highlight">Add highlight</button>`
  const sectionOptions = ['hero','stories','categories','products','himachal','combos','why','reviews','delivery'].map((id) => `<label class="admin-section-toggle"><input type="checkbox" name="visibleSection" value="${id}" ${!content?.hiddenHomeSections?.includes(id) ? 'checked' : ''}><span>${id[0].toUpperCase()}${id.slice(1)} section</span></label>`).join('')
  const navigationRows = (content?.navigation || []).map((item, index) => `<div class="admin-navigation-row"><input name="navLabel${index}" value="${escapeHtml(item.label)}" maxlength="40"><input name="navPath${index}" value="${escapeHtml(item.path)}" maxlength="200"><button type="button" class="remove-btn" data-remove-nav="${index}">Remove</button></div>`).join('')
  const blockRows = (content?.customBlocks || []).map((block, index) => `<article class="admin-content-block"><label>Title<input name="blockTitle${index}" value="${escapeHtml(block.title)}" maxlength="160"></label><label>Text<textarea name="blockText${index}" rows="3" maxlength="1000">${escapeHtml(block.text)}</textarea></label><label>Image URL<input name="blockImage${index}" value="${escapeHtml(block.image)}" maxlength="2000"></label><label>Button label<input name="blockButton${index}" value="${escapeHtml(block.buttonLabel)}" maxlength="60"></label><label>Button link<input name="blockPath${index}" value="${escapeHtml(block.path)}" maxlength="500"></label><label class="admin-product-availability"><input name="blockEnabled${index}" type="checkbox" ${block.enabled !== false ? 'checked' : ''}><span>Visible</span></label><button type="button" class="remove-btn" data-remove-block="${index}">Remove block</button></article>`).join('')
  const contentPanel = `<section class="page-card section-block admin-panel" data-admin-panel="content" ${activeTab !== 'content' ? 'hidden' : ''}><div class="admin-panel-heading"><div><h2>Website content</h2><p>Edit brand text, navigation, homepage sections and custom blocks.</p></div></div><form class="contact-form admin-content-form" id="admin-content-form"><h3>Brand and navigation</h3><div class="admin-content-grid"><label>Brand name<input name="brandName" value="${escapeHtml(content?.brandName || 'PahadiKiltu')}" maxlength="60"></label><label>Footer text<input name="footerText" value="${escapeHtml(content?.footerText || 'Freshness Delivered Daily.')}" maxlength="120"></label><label>WhatsApp number<input name="whatsappNumber" value="${escapeHtml(content?.whatsappNumber || '917018777497')}" maxlength="20"></label><label>Default WhatsApp message<input name="whatsappDefaultMessage" value="${escapeHtml(content?.whatsappDefaultMessage || '')}" maxlength="300"></label></div><h3>Navigation links</h3><div id="admin-navigation-editor">${navigationRows}</div><button type="button" class="btn secondary" id="admin-add-navigation">Add navigation link</button><h3>Homepage hero</h3><div class="admin-content-grid"><label>Eyebrow<input name="homeEyebrow" value="${escapeHtml(content?.home?.eyebrow || '')}" maxlength="100"></label><label>Title<input name="homeTitle" value="${escapeHtml(content?.home?.title || '')}" maxlength="160"></label><label>Assurance<input name="homeAssurance" value="${escapeHtml(content?.home?.assurance || '')}" maxlength="180"></label><label>Origin<input name="homeOrigin" value="${escapeHtml(content?.home?.origin || '')}" maxlength="180"></label><label class="admin-content-full">Description<textarea name="homeDescription" rows="3" maxlength="500">${escapeHtml(content?.home?.description || '')}</textarea></label></div><h3>About page</h3><div class="admin-content-grid"><label>Eyebrow<input name="aboutEyebrow" value="${escapeHtml(content?.about?.eyebrow || '')}" maxlength="100"></label><label>Title<input name="aboutTitle" value="${escapeHtml(content?.about?.title || '')}" maxlength="160"></label><label class="admin-content-full">Paragraphs (one per line)<textarea name="aboutParagraphs" rows="5" maxlength="2000">${escapeHtml((content?.about?.paragraphs || []).join('\n'))}</textarea></label></div><h3>Contact page</h3><div class="admin-content-grid"><label>Title<input name="contactTitle" value="${escapeHtml(content?.contact?.title || '')}" maxlength="100"></label><label>Email<input name="contactEmail" type="email" value="${escapeHtml(content?.contact?.email || '')}" maxlength="160"></label><label>Phone<input name="contactPhone" value="${escapeHtml(content?.contact?.phone || '')}" maxlength="30"></label><label>Address<input name="contactAddress" value="${escapeHtml(content?.contact?.address || '')}" maxlength="240"></label></div><h3>Homepage sections</h3><div class="admin-section-grid">${sectionOptions}</div><h3>Custom homepage blocks</h3><div id="admin-custom-blocks">${blockRows}</div><button type="button" class="btn secondary" id="admin-add-block">Add custom block</button><button type="submit" class="btn primary">Save website content</button></form></section>`
  const editableContentPanel = contentPanel
    .replace('<h3>Navigation links</h3>', '<h3>Social profiles</h3><div class="admin-content-grid"><label>Instagram profile URL<input name="instagramUrl" type="url" value="' + escapeHtml(content?.instagramUrl || '') + '" maxlength="500" placeholder="https://www.instagram.com/your-profile"></label><label>Facebook profile URL<input name="facebookUrl" type="url" value="' + escapeHtml(content?.facebookUrl || '') + '" maxlength="500" placeholder="https://www.facebook.com/your-page"></label></div><p>Only enter your official HTTPS profile links; empty fields stay hidden in the footer.</p><h3>Navigation links</h3>')
    .replace('<h3>Homepage hero</h3>', '<details class="admin-page-editor" open><summary>Home page</summary><h4>Homepage hero</h4>')
    .replace('<h3>About page</h3>', `${adminPageSectionsEditor('home', content)}</details><details class="admin-page-editor"><summary>About page</summary><h4>About page content</h4>`)
    .replace('<h3>Contact page</h3>', `${aboutHighlightsEditor}${adminPageSectionsEditor('about', content)}</details>${storyEditor}${blogEditor}${farmEditor}<details class="admin-page-editor"><summary>Contact page</summary><h4>Contact information</h4>`)
    .replace('<h3>Homepage sections</h3>', `${adminPageSectionsEditor('contact', content)}</details><details class="admin-page-editor"><summary>Home page layout</summary><h4>Homepage section visibility</h4>`)
    .replace('<button type="submit" class="btn primary">Save website content</button>', '</details><button type="submit" class="btn primary">Save website content</button>')
  return `<div class="admin-layout"><section class="page-card section-block admin-welcome"><p class="eyebrow">Your store dashboard</p><h1>What would you like to update?</h1><p>Choose a section below. Your changes save to the store and appear on the website after saving.</p><div class="admin-summary"><span><strong>${state.adminProducts.length}</strong> products</span><span><strong>${state.adminImages.filter((imageEntry) => imageEntry.customized).length}</strong> custom images</span><span><strong>${state.adminPhotoStories.length}</strong> extra homepage photos</span></div></section><nav class="admin-tabs" aria-label="Store management sections">${[['products', 'Products & prices'], ['images', 'Website photos'], ['photos', 'Homepage gallery'], ['orders', 'Orders & reviews'], ['content', 'Website content']].map(([tab, label]) => `<button type="button" class="admin-tab${activeTab === tab ? ' is-active' : ''}" data-admin-tab="${tab}" aria-selected="${activeTab === tab}">${label}</button>`).join('')}</nav><section class="page-card section-block admin-panel" data-admin-panel="products" ${activeTab !== 'products' ? 'hidden' : ''}><div class="admin-panel-heading"><div><h2>Products & prices</h2><p>Find a product, change its details or price, and save. Prices are per kilogram.</p></div><span class="admin-count">${state.adminProducts.length} products</span></div><form class="admin-create-product" id="admin-product-create-form"><h3>Add a product</h3><div class="admin-product-create-grid"><label>Product name<input name="name" maxlength="100" placeholder="For example, Himachali Rajma" required></label><label>Category<select name="categorySlug" required>${productCategories.map((category) => `<option value="${category.slug}">${escapeHtml(category.name)}</option>`).join('')}</select></label><label>Price per kg (₹)<input name="priceInRupees" type="number" min="0.01" max="100000" step="0.01" placeholder="0.00" required></label><label class="admin-product-create-description">Short description<textarea name="info" rows="2" maxlength="500" placeholder="A short description customers will see." required></textarea></label></div><details class="admin-product-details"><summary>Optional product details</summary><div class="admin-content-grid"><label>Origin (only if verified)<input name="origin" maxlength="120"></label><label class="admin-content-full">Ingredients<textarea name="ingredients" rows="2" maxlength="1000"></textarea></label><label class="admin-content-full">Nutrition<textarea name="nutrition" rows="2" maxlength="1000"></textarea></label><label>Storage instructions<input name="storageInstructions" maxlength="500"></label><label>Shipping information<input name="shippingInfo" maxlength="500"></label><label>Return/refund policy<input name="returnPolicy" maxlength="500"></label><label class="admin-content-full">Additional product image URLs (one HTTPS URL per line, up to 8)<textarea name="galleryImages" rows="3" maxlength="16000"></textarea></label></div></details><p>After adding, you can upload a product photo below its card.</p><button type="submit" class="btn primary">Add product</button></form><div class="admin-filters"><label>Find a product<input type="search" id="admin-product-search" placeholder="Search by name" autocomplete="off"></label><label>Category<select id="admin-product-category"><option value="">All categories</option>${productCategories.map((category) => `<option value="${category.slug}">${escapeHtml(category.name)}</option>`).join('')}</select></label></div><div class="admin-product-grid">${productCards}</div><p class="admin-no-results" id="admin-product-empty" hidden>No products match your search.</p></section><section class="page-card section-block admin-panel" data-admin-panel="images" ${activeTab !== 'images' ? 'hidden' : ''}><div class="admin-panel-heading"><div><h2>Website photos</h2><p>Select a new photo next to the place you want to update. You can restore the original anytime.</p></div><span class="admin-count">${storefrontImageCards ? state.adminImages.filter((imageEntry) => !imageEntry.target.startsWith('product:')).length : 0} image spots</span></div><div class="admin-filters"><label>Find a photo spot<input type="search" id="admin-image-search" placeholder="Search images" autocomplete="off"></label><label>Show<select id="admin-image-type"><option value="">All photo spots</option><option value="category">Category photos</option><option value="storefront">Other website photos</option></select></label></div><div class="admin-image-grid">${storefrontImageCards}</div><p class="admin-no-results" id="admin-image-empty" hidden>No photo spots match your search.</p></section><section class="page-card section-block admin-panel" data-admin-panel="photos" ${activeTab !== 'photos' ? 'hidden' : ''}><div class="admin-panel-heading"><div><h2>Homepage gallery</h2><p>Add or remove extra photos shown in the “Fresh from the hills” section.</p></div><span class="admin-count">${state.adminPhotoStories.length} extra photos</span></div><form class="contact-form admin-photo-story-form" id="admin-photo-story-form"><label for="admin-photo-title">Photo title</label><input id="admin-photo-title" name="title" maxlength="120" placeholder="Example: Fresh apples from the orchard" required><label for="admin-photo-label">Small label<input id="admin-photo-label" name="label" maxlength="60" placeholder="Example: Apple harvest" required></label><label for="admin-photo-description">Short description (optional)<textarea id="admin-photo-description" name="description" rows="2" maxlength="240" placeholder="Tell customers a little about this photo."></textarea></label><label for="admin-photo-file">Choose a photo (JPEG, PNG, WebP or GIF; up to 2 MB)<input id="admin-photo-file" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required></label><button type="submit" class="btn primary">Add photo to homepage</button></form><div class="admin-image-grid">${photoStoryCards || '  <p class="admin-empty-note">No extra homepage photos yet. Add one using the form above.</p>'}</div></section><section class="page-card section-block admin-panel" data-admin-panel="orders" ${activeTab !== 'orders' ? 'hidden' : ''}><div class="admin-panel-heading"><div><h2>Order fulfillment</h2><p>Update order progress and add a carrier tracking reference for customers.</p></div><span class="admin-count">${state.adminOrders.length} orders</span></div><div class="admin-orders-list">${orderCards || '<p class="admin-empty-note">No orders have been placed yet.</p>'}</div><h2>Pending product reviews</h2><p>Approve only reviews that meet store guidelines. Approved reviews appear on product pages.</p><div class="admin-reviews-list">${reviewCards || '<p class="admin-empty-note">No reviews are waiting for approval.</p>'}</div></section>${editableContentPanel}</div>`
}

function pageContent(path) {
  if (path === '/') return homePage()
  if (path === '/about') return aboutPage()
  if (path === '/our-story') return storyPage()
  if (path === '/blog') return blogPage()
  if (path === '/farm') return farmStoriesPage()
  if (path === '/products') return productsPage()
  if (path.startsWith('/products/')) return categoryPage(path.split('/')[2])
  if (path.startsWith('/product/')) return productDetailPage(decodeURIComponent(path.slice('/product/'.length)))
  if (path === '/cart') return cartPage()
  if (path === '/wishlist') return wishlistPage()
  if (path === '/account') return accountPage()
  if (path === '/contact-us') return contactPage()
  if (['/shipping', '/returns', '/privacy', '/terms'].includes(path)) return policyPage(path)
  if (path === '/faq') return faqPage()
  if (path === '/admin') return adminPage()
  return homePage()
}

function render() {
  mediaObserver?.disconnect()
  root.querySelectorAll('video[data-auto-play]').forEach((video) => video.pause())
  const path = window.location.pathname
  const brandName = state.siteContent?.brandName || 'PahadiKiltu'
  const footerText = state.siteContent?.footerText || 'Freshness Delivered Daily.'
  const socialLinks = [
    state.siteContent?.instagramUrl ? `<a href="${escapeHtml(state.siteContent.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram</a>` : '',
    state.siteContent?.facebookUrl ? `<a href="${escapeHtml(state.siteContent.facebookUrl)}" target="_blank" rel="noopener noreferrer">Facebook</a>` : '',
  ].filter(Boolean).join('')
  const footer = `<footer class="site-footer"><div class="site-footer-content"><div><h2>${escapeHtml(brandName)}</h2><p>Bringing Himachal closer to you.</p><div class="site-footer-links">${link('/about', 'About Us')}${link('/our-story', 'Our Story')}${link('/contact-us', 'Contact Us')}</div></div><div><h3>Customer information</h3><div class="site-footer-links">${link('/shipping', 'Shipping & Delivery')}${link('/returns', 'Returns & Refunds')}${link('/privacy', 'Privacy')}${link('/terms', 'Terms & Conditions')}${link('/faq', 'FAQs')}</div></div><div><h3>Connect</h3><div class="site-footer-links"><a href="${whatsappLink(state.siteContent?.whatsappDefaultMessage || 'Hello PahadiKiltu, I have a question.')}" target="_blank" rel="noopener noreferrer">WhatsApp support</a>${socialLinks || '<span>Social profiles coming soon</span>'}</div></div></div><p class="site-footer-copyright">© ${new Date().getFullYear()} ${escapeHtml(brandName)}. ${escapeHtml(footerText)}</p></footer>`
  root.innerHTML = `<div class="site-shell">${header()}<main class="site-main">${pageContent(path)}</main>${footer}</div><a class="floating-whatsapp" href="${whatsappLink(state.siteContent?.whatsappDefaultMessage || 'Hello PahadiKiltu, I have a question about an order.')}" target="_blank" rel="noopener noreferrer" aria-label="Contact ${escapeHtml(brandName)} on WhatsApp">WhatsApp</a><div id="toast-container" aria-live="polite"></div>`
  if (path === '/admin') {
    addAdminStockFields()
    addAdminOrderTools()
  }
  updatePageMetadata(path)
  const search = document.querySelector('#product-search')
  if (search) applyCatalogFilters()
  if (path.startsWith('/product/')) {
    const sku = decodeURIComponent(path.slice('/product/'.length))
    if (!state.productReviews[sku]?.loaded) void loadProductReviews(sku)
  }
  mediaObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const card = entry.target
      const video = card.querySelector('video[data-auto-play]')
      const toggle = card.querySelector('[data-video-toggle]')
      if (entry.isIntersecting) {
        card.classList.add('in-view')
        if (video && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          video.play().then(() => {
            card.classList.add('is-playing')
            if (toggle) toggle.textContent = 'Pause Video'
          }).catch(() => {
            card.classList.remove('is-playing')
            if (toggle) toggle.textContent = 'Play Video'
          })
        }
      } else {
        card.classList.remove('is-playing')
        if (video) {
          video.pause()
          if (toggle) toggle.textContent = 'Play Video'
        }
        card.classList.remove('in-view')
      }
    }
  }, { threshold: 0.25 })
  document.querySelectorAll('.hero-section, .section-block, .video-card, .farm-media-card, .photo-story-card, .catalog-product-card').forEach((card) => {
    mediaObserver.observe(card)
  })
  if (path === '/admin' && state.admin && !state.adminImagesLoaded) void loadAdminImages()
}

function addAdminStockFields() {
  const panelDescription = document.querySelector('[data-admin-panel="products"] .admin-panel-heading p')
  if (panelDescription) panelDescription.textContent = 'Food prices and stock are per kilogram; quarter-kilogram stock increments are supported. Clothing is managed by size, colour, material and per-item stock.'
  const createGrid = document.querySelector('#admin-product-create-form .admin-product-create-grid')
  if (createGrid) {
    const priceLabel = createGrid.querySelector('[name="priceInRupees"]')?.closest('label')
    if (priceLabel) priceLabel.dataset.adminKgField = ''
    createGrid.insertAdjacentHTML('beforeend', '<label data-admin-kg-field>Available quantity (kg)<input name="availableQuantity" type="number" min="0" max="100000" step="0.25" value="0" required></label><label data-admin-variants-field hidden>Clothing variants (one per line: size | colour | material | price ₹ | stock in items)<textarea name="variants" rows="4" placeholder="S | Forest green | Wool | 1499 | 3"></textarea></label>')
  }

  for (const form of document.querySelectorAll('[data-admin-product-form]')) {
    const product = state.adminProducts.find((item) => item.sku === form.dataset.sku)
    const availability = form.querySelector('[name="isAvailable"]')?.closest('label')
    if (!product || !availability) continue
    const isClothing = product.unit === 'piece'
    if (isClothing) {
      form.querySelector('[name="priceInRupees"]')?.closest('label')?.remove()
      const variantText = (product.variants || []).map((variant) => [
        variant.size,
        variant.color,
        variant.material,
        variant.priceInRupees,
        variant.availableQuantity,
      ].join(' | ')).join('\n')
      availability.insertAdjacentHTML('beforebegin', `<label data-admin-variants-field>Clothing variants (one per line: size | colour | material | price ₹ | stock in items)<textarea name="variants" rows="4" required placeholder="S | Forest green | Wool | 1499 | 3">${escapeHtml(variantText)}</textarea></label>`)
    }
    const stock = isClothing
      ? (product.variants || []).reduce((total, variant) => total + (Number(variant.availableQuantity) || 0), 0)
      : Number(product.availableQuantity) || 0
    const stockSummary = form.closest('.admin-product-card')?.querySelector('.admin-product-preview > span')
    if (stockSummary) stockSummary.textContent = product.isAvailable && stock > 0 ? `${formatQuantity(stock, product.unit)} in stock` : 'Out of stock'
    if (!isClothing) availability.insertAdjacentHTML('beforebegin', `<label>Available quantity (kg)<input name="availableQuantity" type="number" min="0" max="100000" step="0.25" value="${stock}" required></label>`)
  }
  updateAdminProductUnitFields()
}

function addAdminOrderTools() {
  const panel = document.querySelector('[data-admin-panel="orders"]')
  const heading = panel?.querySelector('.admin-panel-heading')
  if (!panel || !heading) return
  const summary = summarizeOrderSales(state.adminOrders)
  const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })
  heading.insertAdjacentHTML('afterend', `<div class="admin-sales-tools"><div class="admin-sales-summary"><span><strong>Today</strong>${summary.todayCount} orders · ${currency.format(summary.todayTotal)}</span><span><strong>This month</strong>${summary.monthCount} orders · ${currency.format(summary.monthTotal)}</span></div><button type="button" class="btn secondary" data-admin-orders-export ${state.adminOrders.length ? '' : 'disabled'}>Download orders for Excel (CSV)</button></div>`)
}

function updateAdminProductUnitFields() {
  const createForm = document.querySelector('#admin-product-create-form')
  if (!createForm) return
  const isClothing = createForm.querySelector('[name="categorySlug"]')?.value === 'pahadi-clothing'
  for (const field of createForm.querySelectorAll('[data-admin-kg-field]')) {
    field.hidden = isClothing
    const input = field.querySelector('input')
    if (input) input.required = !isClothing
  }
  const variantsField = createForm.querySelector('[data-admin-variants-field]')
  if (variantsField) {
    variantsField.hidden = !isClothing
    variantsField.querySelector('textarea').required = isClothing
  }
}

async function loadAdminImages() {
  try {
    const headers = { Authorization: `Bearer ${state.admin.token}` }
    const [imagesResponse, productsResponse, photoStoriesResponse, contentResponse, ordersResponse, reviewsResponse] = await Promise.all([
      fetch(`${API_BASE_URL}/api/admin/images`, { headers }),
      fetch(`${API_BASE_URL}/api/admin/products`, { headers }),
      fetch(`${API_BASE_URL}/api/admin/photo-stories`, { headers }),
      fetch(`${API_BASE_URL}/api/admin/content`, { headers }),
      fetch(`${API_BASE_URL}/api/admin/orders`, { headers }),
      fetch(`${API_BASE_URL}/api/admin/reviews`, { headers }),
    ])
    const [imagesResult, productsResult, photoStoriesResult, contentResult, ordersResult, reviewsResult] = await Promise.all([
      imagesResponse.json().catch(() => ({})),
      productsResponse.json().catch(() => ({})),
      photoStoriesResponse.json().catch(() => ({})),
      contentResponse.json().catch(() => ({})),
      ordersResponse.json().catch(() => ({})),
      reviewsResponse.json().catch(() => ({})),
    ])
    if (!imagesResponse.ok) throw new Error(imagesResult.error || 'Images could not be loaded.')
    if (!productsResponse.ok) throw new Error(productsResult.error || 'Products could not be loaded.')
    if (!photoStoriesResponse.ok) throw new Error(photoStoriesResult.error || 'Photo stories could not be loaded.')
    if (!contentResponse.ok) throw new Error(contentResult.error || 'Website content could not be loaded.')
    if (!ordersResponse.ok) throw new Error(ordersResult.error || 'Orders could not be loaded.')
    if (!reviewsResponse.ok) throw new Error(reviewsResult.error || 'Reviews could not be loaded.')
    state.adminImages = imagesResult.images
    state.adminProducts = productsResult.products
    state.adminPhotoStories = photoStoriesResult.stories
    state.adminOrders = ordersResult.orders
    state.adminReviews = reviewsResult.reviews
    state.adminContent = contentResult.content
    state.adminImagesLoaded = true
    if (window.location.pathname === '/admin') render()
  } catch (error) {
    showToast(error.message || 'Images could not be loaded.', 'error')
    if (error.message === 'Admin login is required.') {
      state.admin = null
      state.adminImagesLoaded = false
      saveState()
      if (window.location.pathname === '/admin') render()
    }
  }
}

function findItem(reference) {
  for (const category of productCategories) {
    const item = category.items.find((entry) => entry.sku === reference)
    if (item) return { item, category }
  }
  return null
}

function addToCart(reference, replace = false, quantity = 1, variantId = '') {
  const found = findItem(reference)
  if (!found?.item) return false
  const isPiece = found.item.unit === 'piece'
  const variant = isPiece ? found.item.variants?.find((entry) => entry.id === variantId) : null
  if (isPiece && !variant) {
    showToast('Choose a clothing size, colour and material first.', 'error')
    return false
  }
  const stock = Number(isPiece ? variant.availableQuantity : found.item.availableQuantity) || 0
  const requestedQuantity = Number(quantity)
  const quantityStep = purchaseStepFor({ categorySlug: found.category.slug })
  if (!Number.isFinite(requestedQuantity) || requestedQuantity < (isPiece ? 1 : quantityStep) || requestedQuantity > 99
    || (isPiece ? !Number.isInteger(requestedQuantity)
      : Math.abs(Math.round(requestedQuantity / quantityStep) * quantityStep - requestedQuantity) > 1e-8)) {
    showToast(isPiece ? 'Choose a whole number of items.' : `Choose a valid quantity in ${formatPackSize(quantityStep)} increments.`, 'error')
    return false
  }
  const selectedQuantity = requestedQuantity
  const cartId = isPiece ? `${reference}:${variant.id}` : reference
  const existingQuantity = replace ? 0 : (state.cartItems.find((item) => item.id === cartId)?.quantity || 0)
  if (found.item.isAvailable === false || existingQuantity + selectedQuantity > stock) {
    const message = found.item.isAvailable === false
      ? 'This product is currently unavailable.'
      : stock === 0
        ? 'This product is out of stock.'
        : isPiece
          ? `Only ${stock - existingQuantity} items of this variant are available.`
          : `Only ${stock - existingQuantity} kg of this product are available.`
    showToast(message, 'error')
    return false
  }
  const newItem = itemWithCartData(found.item, found.category.name, selectedQuantity, variant, found.category.slug)
  if (replace) state.cartItems = [newItem]
  else {
    const existing = state.cartItems.find((item) => item.id === newItem.id)
    state.cartItems = existing ? state.cartItems.map((item) => item.id === newItem.id ? { ...item, quantity: item.quantity + selectedQuantity } : item) : [...state.cartItems, newItem]
  }
  saveState()
  render()
  if (replace) navigate('/cart')
  return true
}

function selectedProductQuantity(button) {
  const details = button.closest('[data-product-detail]')
  if (details) {
    const pieceCount = details.querySelector('[data-piece-count]')
    if (pieceCount) return Number(pieceCount.value || 1)
    const packSize = Number(details.querySelector('[data-detail-weight]')?.value || 0.5)
    const packCount = Number(details.querySelector('[data-detail-pack-count]')?.value || 1)
    return packSize * packCount
  }
  return Number(button.closest('[data-product-card]')?.querySelector('[data-product-quantity]')?.value || 1)
}

function selectedProductVariant(button) {
  return button.closest('[data-product-detail]')?.querySelector('[data-apparel-variant]')?.value || ''
}

function productDetailsFromForm(formData) {
  return {
    origin: String(formData.get('origin') || '').trim(),
    ingredients: String(formData.get('ingredients') || '').trim(),
    nutrition: String(formData.get('nutrition') || '').trim(),
    storageInstructions: String(formData.get('storageInstructions') || '').trim(),
    shippingInfo: String(formData.get('shippingInfo') || '').trim(),
    returnPolicy: String(formData.get('returnPolicy') || '').trim(),
    galleryImages: String(formData.get('galleryImages') || '').split(/\r?\n/).map((url) => url.trim()).filter(Boolean),
  }
}

function navigate(path) {
  window.history.pushState({}, '', path)
  render()
}

async function moderateAdminReview(button) {
  button.disabled = true
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/reviews/${encodeURIComponent(button.dataset.adminReviewId)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${state.admin.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ approved: button.dataset.adminReviewApproved === 'true' }),
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Review could not be updated.')
    state.adminImagesLoaded = false
    await loadAdminImages()
    showToast(button.dataset.adminReviewApproved === 'true' ? 'Review approved' : 'Review rejected')
  } catch (error) {
    showToast(error.message || 'Review could not be updated.', 'error')
  } finally {
    button.disabled = false
  }
}

document.addEventListener('click', (event) => {
  const productNavigationToggle = event.target.closest('.nav-product-toggle')
  if (productNavigationToggle) {
    const isExpanded = productNavigationToggle.getAttribute('aria-expanded') === 'true'
    productNavigationToggle.setAttribute('aria-expanded', String(!isExpanded))
    document.querySelector('#product-subnavigation')?.classList.toggle('is-open', !isExpanded)
    return
  }
  const menuToggle = event.target.closest('.menu-toggle')
  if (menuToggle) {
    const navigation = document.querySelector('#site-navigation')
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
    menuToggle.setAttribute('aria-expanded', String(!isExpanded))
    menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation')
    navigation?.classList.toggle('is-open', !isExpanded)
    return
  }
  const checkoutNext = event.target.closest('[data-checkout-next]')
  const checkoutBack = event.target.closest('[data-checkout-back]')
  if (checkoutNext || checkoutBack) {
    const form = document.querySelector('#order-form')
    if (!form) return
    const nextStep = Number(checkoutNext?.dataset.checkoutNext || checkoutBack?.dataset.checkoutBack)
    if (nextStep === 3) {
      const errors = validateCheckoutForm(form, true)
      if (Object.keys(errors).length) {
        state.checkoutStep = 2
        render()
        focusFirstCheckoutError()
        return
      }
    } else {
      state.checkoutCustomer = readCheckoutCustomer(form)
    }
    state.checkoutStep = nextStep
    render()
    document.querySelector(`[data-checkout-step-panel="${nextStep}"] h2`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return
  }
  const exportOrders = event.target.closest('[data-admin-orders-export]')
  if (exportOrders) {
    downloadOrdersCsv(state.adminOrders)
    return
  }
  const catalogMenuToggle = event.target.closest('.catalog-menu-toggle')
  if (catalogMenuToggle) {
    const menu = document.querySelector('#catalog-menu')
    const isExpanded = catalogMenuToggle.getAttribute('aria-expanded') === 'true'
    catalogMenuToggle.setAttribute('aria-expanded', String(!isExpanded))
    catalogMenuToggle.setAttribute('aria-label', isExpanded ? 'Open product menu' : 'Close product menu')
    menu?.classList.toggle('is-open', !isExpanded)
    return
  }
  const adminTab = event.target.closest('[data-admin-tab]')
  if (adminTab) {
    state.adminTab = adminTab.dataset.adminTab
    render()
    return
  }
  const reviewModeration = event.target.closest('[data-admin-review-id]')
  if (reviewModeration) {
    void moderateAdminReview(reviewModeration)
    return
  }
  if (event.target.closest('#admin-add-navigation')) {
    const container = document.querySelector('#admin-navigation-editor')
    const index = container?.querySelectorAll('.admin-navigation-row').length || 0
    container?.insertAdjacentHTML('beforeend', `<div class="admin-navigation-row"><input name="navLabel${index}" maxlength="40" placeholder="Link label"><input name="navPath${index}" maxlength="200" placeholder="/page-path"><button type="button" class="remove-btn" data-remove-nav="${index}">Remove</button></div>`)
    return
  }
  if (event.target.closest('#admin-add-block')) {
    const container = document.querySelector('#admin-custom-blocks')
    const index = container?.querySelectorAll('.admin-content-block').length || 0
    container?.insertAdjacentHTML('beforeend', `<article class="admin-content-block"><label>Title<input name="blockTitle${index}" maxlength="160"></label><label>Text<textarea name="blockText${index}" rows="3" maxlength="1000"></textarea></label><label>Image URL<input name="blockImage${index}" maxlength="2000"></label><label>Button label<input name="blockButton${index}" maxlength="60"></label><label>Button link<input name="blockPath${index}" maxlength="500"></label><label class="admin-product-availability"><input name="blockEnabled${index}" type="checkbox" checked><span>Visible</span></label><button type="button" class="remove-btn" data-remove-block="${index}">Remove block</button></article>`)
    return
  }
  if (event.target.closest('#admin-add-blog-story')) {
    const container = document.querySelector('#admin-blog-stories')
    if (!container) return
    if (container.querySelectorAll('[data-blog-story-row]').length >= 50) {
      showToast('A blog can contain up to 50 story cards.', 'error')
      return
    }
    container.insertAdjacentHTML('beforeend', adminBlogStoryRow())
    return
  }
  const blogStoryRemove = event.target.closest('[data-blog-story-remove]')
  if (blogStoryRemove) {
    blogStoryRemove.closest('[data-blog-story-row]')?.remove()
    return
  }
  const blogStoryUp = event.target.closest('[data-blog-story-up]')
  if (blogStoryUp) {
    const row = blogStoryUp.closest('[data-blog-story-row]')
    const previous = row?.previousElementSibling
    if (row && previous) row.parentElement.insertBefore(row, previous)
    return
  }
  const blogStoryDown = event.target.closest('[data-blog-story-down]')
  if (blogStoryDown) {
    const row = blogStoryDown.closest('[data-blog-story-row]')
    const next = row?.nextElementSibling
    if (row && next) row.parentElement.insertBefore(row, next.nextElementSibling)
    return
  }
  const addPageSection = event.target.closest('[data-add-page-section]')
  if (addPageSection) {
    const list = document.querySelector(`[data-page-section-list="${addPageSection.dataset.addPageSection}"]`)
    if (!list) return
    if (list.querySelectorAll('[data-page-section-row]').length >= 30) {
      showToast('A page can contain up to 30 editable sections.', 'error')
      return
    }
    list.insertAdjacentHTML('beforeend', adminPageSectionRow({ id: crypto.randomUUID() }))
    return
  }
  const pageSectionRemove = event.target.closest('[data-page-section-remove]')
  if (pageSectionRemove) {
    pageSectionRemove.closest('[data-page-section-row]')?.remove()
    return
  }
  const pageSectionUp = event.target.closest('[data-page-section-up]')
  if (pageSectionUp) {
    const row = pageSectionUp.closest('[data-page-section-row]')
    const previous = row?.previousElementSibling
    if (row && previous) row.parentElement.insertBefore(row, previous)
    return
  }
  const pageSectionDown = event.target.closest('[data-page-section-down]')
  if (pageSectionDown) {
    const row = pageSectionDown.closest('[data-page-section-row]')
    const next = row?.nextElementSibling
    if (row && next) row.parentElement.insertBefore(row, next.nextElementSibling)
    return
  }
  const addPageMedia = event.target.closest('[data-add-page-media]')
  if (addPageMedia) {
    const list = addPageMedia.closest('[data-page-section-row]')?.querySelector('[data-page-media-list]')
    if (!list) return
    if (list.querySelectorAll('[data-page-media-row]').length >= 50) {
      showToast('A gallery can contain up to 50 media items.', 'error')
      return
    }
    list.insertAdjacentHTML('beforeend', adminPageMediaRow({ id: crypto.randomUUID() }))
    return
  }
  const pageMediaRemove = event.target.closest('[data-page-media-remove]')
  if (pageMediaRemove) {
    pageMediaRemove.closest('[data-page-media-row]')?.remove()
    return
  }
  const pageMediaUp = event.target.closest('[data-page-media-up]')
  if (pageMediaUp) {
    const row = pageMediaUp.closest('[data-page-media-row]')
    const previous = row?.previousElementSibling
    if (row && previous) row.parentElement.insertBefore(row, previous)
    return
  }
  const pageMediaDown = event.target.closest('[data-page-media-down]')
  if (pageMediaDown) {
    const row = pageMediaDown.closest('[data-page-media-row]')
    const next = row?.nextElementSibling
    if (row && next) row.parentElement.insertBefore(row, next.nextElementSibling)
    return
  }
  if (event.target.closest('#admin-add-about-highlight')) {
    const list = document.querySelector('#admin-about-highlights')
    if (!list) return
    if (list.querySelectorAll('[data-about-highlight-row]').length >= 20) {
      showToast('A page can contain up to 20 highlights.', 'error')
      return
    }
    list.insertAdjacentHTML('beforeend', adminAboutHighlightRow())
    return
  }
  const aboutHighlightRemove = event.target.closest('[data-about-highlight-remove]')
  if (aboutHighlightRemove) {
    aboutHighlightRemove.closest('[data-about-highlight-row]')?.remove()
    return
  }
  const aboutHighlightUp = event.target.closest('[data-about-highlight-up]')
  if (aboutHighlightUp) {
    const row = aboutHighlightUp.closest('[data-about-highlight-row]')
    const previous = row?.previousElementSibling
    if (row && previous) row.parentElement.insertBefore(row, previous)
    return
  }
  const aboutHighlightDown = event.target.closest('[data-about-highlight-down]')
  if (aboutHighlightDown) {
    const row = aboutHighlightDown.closest('[data-about-highlight-row]')
    const next = row?.nextElementSibling
    if (row && next) row.parentElement.insertBefore(row, next.nextElementSibling)
    return
  }
  const adminLogout = event.target.closest('[data-admin-logout]')
  if (adminLogout) {
    state.admin = null
    state.adminImages = []
    state.adminProducts = []
    state.adminOrders = []
    state.adminReviews = []
    state.adminPhotoStories = []
    state.adminContent = null
    state.adminImagesLoaded = false
    saveState()
    navigate('/')
    showToast('Admin logged out')
    return
  }
  const wishlistToggle = event.target.closest('[data-wishlist]')
  if (wishlistToggle) {
    const sku = wishlistToggle.dataset.wishlist
    state.wishlistSkus = state.wishlistSkus.includes(sku)
      ? state.wishlistSkus.filter((item) => item !== sku)
      : [...state.wishlistSkus, sku]
    saveState()
    render()
    showToast(state.wishlistSkus.includes(sku) ? 'Added to wishlist' : 'Removed from wishlist')
    return
  }
  const imageChoice = event.target.closest('[data-product-image-choice]')
  if (imageChoice) {
    const mainImage = document.querySelector('#product-detail-image')
    if (mainImage) mainImage.src = imageChoice.dataset.productImageChoice
    return
  }
  const route = event.target.closest('[data-route]')
  if (route) { event.preventDefault(); const label = route.textContent.trim(); navigate(route.getAttribute('href')); showToast(`Opening ${label}`); return }
  const add = event.target.closest('[data-add]')
  if (add) {
    if (addToCart(add.dataset.add, false, selectedProductQuantity(add), selectedProductVariant(add))) markClicked(add, 'Added to cart')
    return
  }
  const buy = event.target.closest('[data-buy]')
  if (buy) {
    if (addToCart(buy.dataset.buy, true, selectedProductQuantity(buy), selectedProductVariant(buy))) markClicked(buy, 'Opening checkout')
    return
  }
  const farmFilter = event.target.closest('[data-farm-filter]')
  if (farmFilter) {
    const selectedFilter = farmFilter.dataset.farmFilter
    document.querySelectorAll('[data-farm-filter]').forEach((button) => button.setAttribute('aria-pressed', String(button === farmFilter)))
    const cards = [...document.querySelectorAll('.farm-media-card')]
    cards.forEach((card) => {
      card.hidden = selectedFilter !== 'all' && card.dataset.mediaType !== selectedFilter
      if (card.hidden) card.querySelector('video[data-auto-play]')?.pause()
    })
    const visibleCount = cards.filter((card) => !card.hidden).length
    document.querySelector('#farm-result-count').textContent = `${visibleCount} ${visibleCount === 1 ? 'story' : 'stories'}`
    return
  }
  const increase = event.target.closest('[data-increase]')
  if (increase) {
    const item = state.cartItems.find((entry) => entry.id === increase.dataset.increase)
    const product = allProducts.find((entry) => entry.sku === item?.sku)
    const stock = item?.variantId
      ? Number(product?.variants?.find((variant) => variant.id === item.variantId)?.availableQuantity) || 0
      : Number(product?.availableQuantity) || 0
    const step = item?.unit === 'piece' ? 1 : purchaseStepFor(product || item)
    if (!item || product?.isAvailable === false || item.quantity + step > stock || item.quantity + step > 99) {
      showToast(product?.isAvailable === false ? 'This product is currently unavailable.' : item?.unit === 'piece'
        ? `Only ${stock} items of this variant are available.`
        : `Only ${stock} kg of this product are available.`, 'error')
      return
    }
    state.cartItems = state.cartItems.map((entry) => entry.id === increase.dataset.increase ? { ...entry, quantity: entry.quantity + step } : entry)
    saveState()
    render()
    showToast('Quantity increased')
    return
  }
  const decrease = event.target.closest('[data-decrease]')
  if (decrease) {
    state.cartItems = state.cartItems.map((item) => {
      const product = allProducts.find((entry) => entry.sku === item.sku)
      const step = item.unit === 'piece' ? 1 : purchaseStepFor(product || item)
      return item.id === decrease.dataset.decrease ? { ...item, quantity: Math.round((item.quantity - step) * 100) / 100 } : item
    }).filter((item) => item.quantity > 0)
    saveState()
    render()
    showToast('Quantity decreased')
    return
  }
  const remove = event.target.closest('[data-remove]')
  if (remove) { state.cartItems = state.cartItems.filter((item) => item.id !== remove.dataset.remove); saveState(); render(); showToast('Item removed'); return }
  const removeNavigation = event.target.closest('[data-remove-nav]')
  if (removeNavigation) {
    removeNavigation.closest('.admin-navigation-row')?.remove()
    return
  }
  const removeBlock = event.target.closest('[data-remove-block]')
  if (removeBlock) {
    removeBlock.closest('.admin-content-block')?.remove()
    return
  }
  const removeAdminImage = event.target.closest('[data-admin-image-delete]')
  if (removeAdminImage) {
    if (!window.confirm('Restore the original photo? The custom photo will be removed.')) return
    void removeManagedImage(removeAdminImage.dataset.adminImageDelete)
    return
  }
  const removeAdminProduct = event.target.closest('[data-admin-product-delete]')
  if (removeAdminProduct) {
    if (!window.confirm('Remove this product from the store? Customers will no longer be able to order it.')) return
    void removeCatalogProductAdmin(removeAdminProduct.dataset.adminProductDelete)
    return
  }
  const removeAdminPhoto = event.target.closest('[data-admin-photo-delete]')
  if (removeAdminPhoto) {
    if (!window.confirm('Remove this photo from the homepage?')) return
    void removeManagedPhotoStory(removeAdminPhoto.dataset.adminPhotoDelete)
    return
  }
  const toggle = event.target.closest('[data-video-toggle]')
  if (toggle) {
    const card = toggle.closest('.hero-section, .video-card, .farm-media-card, .photo-story-card')
    const video = card?.querySelector('video')
    if (!video) return
    if (video.paused) {
      video.play().then(() => {
        card.classList.add('is-playing')
        toggle.textContent = 'Pause Video'
      }).catch(() => showToast('This video could not be played.', 'error'))
      markClicked(toggle, 'Video playing')
    } else {
      video.pause()
      card.classList.remove('is-playing')
      toggle.textContent = 'Play Video'
      markClicked(toggle, 'Video paused')
    }
  }
})

function applyCatalogFilters() {
  const searchTerm = document.querySelector('#product-search')?.value.trim().toLowerCase() || ''
  const category = document.querySelector('#product-category-filter')?.value || ''
  const minimum = Number(document.querySelector('#product-min-price')?.value) || 0
  const maximumInput = document.querySelector('#product-max-price')?.value
  const maximum = maximumInput === '' || maximumInput == null ? Infinity : Number(maximumInput)
  const inStockOnly = document.querySelector('#product-in-stock')?.checked || false
  const sortBy = document.querySelector('#product-sort')?.value || 'featured'
  const grid = document.querySelector('#catalog-product-grid')
  const cards = [...(grid?.querySelectorAll('[data-product-card]') || [])]
  cards.sort((left, right) => {
    if (sortBy === 'price-low' || sortBy === 'price-high') {
      const leftEnquiry = left.dataset.price === 'enquiry'
      const rightEnquiry = right.dataset.price === 'enquiry'
      if (leftEnquiry !== rightEnquiry) return leftEnquiry ? 1 : -1
      const difference = Number(left.dataset.price) - Number(right.dataset.price)
      return (sortBy === 'price-high' ? -difference : difference) || Number(left.dataset.order) - Number(right.dataset.order)
    }
    if (sortBy === 'name') return left.dataset.name.localeCompare(right.dataset.name)
    return Number(left.dataset.order) - Number(right.dataset.order)
  })
  if (grid) grid.append(...cards)
  let visibleCount = 0
  cards.forEach((card) => {
    const categoryMatches = !category
      || (category === 'grains-pulses' ? ['grains', 'traditional-pulses'].includes(card.dataset.category) : card.dataset.category === category)
    const priceMatches = card.dataset.price === 'enquiry'
      ? minimum === 0 && (maximumInput === '' || maximumInput == null)
      : Number(card.dataset.price) >= minimum && Number(card.dataset.price) <= maximum
    const visible = card.dataset.name.includes(searchTerm)
      && categoryMatches
      && priceMatches
      && (!inStockOnly || Number(card.dataset.stock) >= 0.5)
    card.hidden = !visible
    if (visible) visibleCount += 1
  })
  const results = document.querySelector('#catalog-results')
  if (results) results.textContent = `${visibleCount} ${visibleCount === 1 ? 'product' : 'products'}`
  const empty = document.querySelector('#catalog-empty')
  if (empty) empty.hidden = visibleCount > 0
}

document.addEventListener('input', (event) => {
  if (event.target.matches('#product-search, #product-min-price, #product-max-price')) applyCatalogFilters()
  if (event.target.matches('#admin-product-search')) applyAdminProductFilters()
  if (event.target.matches('#admin-image-search')) applyAdminImageFilters()
  if (event.target.matches('[name="pageMediaUrl"]')) {
    const row = event.target.closest('[data-page-media-row]')
    if (row && event.target.value.trim() !== row.dataset.uploadedUrl) {
      row.querySelector('[name="pageMediaId"]').value = ''
      row.querySelector('[name="pageMediaMimeType"]').value = ''
    }
  }
  if (event.target.matches('#order-form [name]') && checkoutFieldNames.includes(event.target.name)) {
    const form = event.target.form
    if (['phone', 'pincode'].includes(event.target.name)) {
      event.target.value = event.target.value.replace(/\D/g, '').slice(0, event.target.name === 'phone' ? 10 : 6)
    }
    state.checkoutCustomer = readCheckoutCustomer(form)
    state.checkoutFieldTouched[event.target.name] = true
    refreshCheckoutField(form, event.target.name)
    if (event.target.name === 'pincode') {
      if (/^\d{6}$/.test(event.target.value)) {
        void checkCheckoutPincode(event.target.value)
      } else {
        lastCheckedPincode = ''
        pincodeCheckSequence += 1
        state.checkoutServiceability = null
        const status = document.querySelector('#checkout-serviceability')
        if (status) {
          status.dataset.status = 'unverified'
          status.textContent = 'Enter a six-digit PIN code to check delivery availability.'
        }
      }
    }
  }
})

document.addEventListener('focusout', (event) => {
  if (!event.target.matches('#order-form [name]') || !checkoutFieldNames.includes(event.target.name)) return
  const form = event.target.form
  if (!form) return
  if (!['phone', 'pincode'].includes(event.target.name)) {
    event.target.value = event.target.value.replace(/\s+/g, ' ').trim()
  }
  state.checkoutCustomer = readCheckoutCustomer(form)
  state.checkoutFieldTouched[event.target.name] = true
  refreshCheckoutField(form, event.target.name)
  if (event.target.name === 'pincode') void checkCheckoutPincode(event.target.value)
})

document.addEventListener('change', (event) => {
  if (event.target.matches('[name="pageSectionType"]')) {
    const row = event.target.closest('[data-page-section-row]')
    const isGallery = event.target.value === 'gallery'
    row.querySelector('[data-page-section-text]').hidden = isGallery
    row.querySelector('[data-page-section-gallery]').hidden = !isGallery
  }
  if (event.target.matches('[data-page-media-upload]') && event.target.files?.[0]) {
    void uploadPageMedia(event.target, event.target.files[0])
  }
  if (event.target.matches('#product-category-filter, #product-in-stock, #product-sort')) applyCatalogFilters()
  if (event.target.matches('[data-detail-weight]')) {
    const purchase = event.target.closest('[data-product-detail]')
    const count = purchase?.querySelector('[data-detail-pack-count]')
    if (count) {
      const product = allProducts.find((item) => item.sku === purchase.dataset.sku)
      const packSize = Number(event.target.value)
      const max = Math.min(Math.floor(99 / packSize), Math.floor((Number(product?.availableQuantity) || 0) / packSize))
      count.max = String(max)
      if (Number(count.value) > max) count.value = String(Math.max(1, max))
    }
  }
  if (event.target.matches('[data-apparel-variant]')) {
    const purchase = event.target.closest('[data-product-detail]')
    const option = event.target.selectedOptions[0]
    const stock = Number(option?.dataset.stock) || 0
    const count = purchase?.querySelector('[data-piece-count]')
    const addButtons = purchase?.querySelectorAll('[data-add], [data-buy]') || []
    const price = purchase?.querySelector('[data-detail-price]')
    const stockLabel = purchase?.querySelector('[data-detail-stock]')
    if (price) price.textContent = `₹${Number(option?.dataset.price) || 0}/item`
    if (stockLabel) stockLabel.textContent = stock ? `${stock} ${stock === 1 ? 'item' : 'items'} available in this variant` : 'Currently unavailable'
    if (count) {
      count.max = String(stock || 1)
      if (Number(count.value) > stock) count.value = String(Math.max(1, stock))
      count.disabled = stock < 1
    }
    addButtons.forEach((button) => {
      button.disabled = stock < 1
      button.textContent = stock < 1 ? 'Unavailable' : button.dataset.buy ? 'Buy Now' : 'Add to Cart'
    })
  }
  if (event.target.matches('#admin-product-category')) applyAdminProductFilters()
  if (event.target.matches('#admin-product-create-form [name="categorySlug"]')) updateAdminProductUnitFields()
  if (event.target.matches('#admin-image-type')) applyAdminImageFilters()
  if (event.target.matches('#order-form [name="paymentMethod"]')) {
    state.checkoutPaymentMethod = event.target.value
    const button = document.querySelector('#order-form button[type="submit"]')
    if (button) button.textContent = event.target.value === 'upi' ? 'Place order & pay with UPI' : 'Place COD order'
  }
})

function focusFirstCheckoutError() {
  const firstInvalid = checkoutFieldNames
    .map((name) => document.querySelector(`#checkout-${name}`))
    .find((field) => field?.getAttribute('aria-invalid') === 'true')
  if (!firstInvalid) return
  firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' })
  firstInvalid.focus({ preventScroll: true })
}

function applyAdminProductFilters() {
  const search = document.querySelector('#admin-product-search')?.value.trim().toLowerCase() || ''
  const category = document.querySelector('#admin-product-category')?.value || ''
  const cards = [...document.querySelectorAll('[data-admin-product-card]')]
  let visible = 0
  for (const card of cards) {
    const matches = card.dataset.productSearch.includes(search)
      && (!category || card.dataset.productCategory === category)
    card.hidden = !matches
    if (matches) visible += 1
  }
  const empty = document.querySelector('#admin-product-empty')
  if (empty) empty.hidden = visible > 0
}

function applyAdminImageFilters() {
  const search = document.querySelector('#admin-image-search')?.value.trim().toLowerCase() || ''
  const type = document.querySelector('#admin-image-type')?.value || ''
  const cards = [...document.querySelectorAll('[data-admin-image-card]')]
  let visible = 0
  for (const card of cards) {
    const matches = card.dataset.imageSearch.includes(search)
      && (!type || card.dataset.imageType === type)
    card.hidden = !matches
    if (matches) visible += 1
  }
  const empty = document.querySelector('#admin-image-empty')
  if (empty) empty.hidden = visible > 0
}

document.addEventListener('submit', async (event) => {
  if (event.target.id === 'header-search-form') {
    event.preventDefault()
    const query = new FormData(event.target).get('query')?.toString().trim() || ''
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : '/products')
    return
  }
  if (event.target.id === 'track-order-form') {
    event.preventDefault()
    const formData = new FormData(event.target)
    const errorElement = document.querySelector('#track-order-error')
    const submitButton = event.target.querySelector('button[type="submit"]')
    submitButton.disabled = true
    errorElement.hidden = true
    try {
      const url = new URL(`${API_BASE_URL}/api/orders/${encodeURIComponent(String(formData.get('orderId')).trim())}`, window.location.origin)
      url.searchParams.set('phone', String(formData.get('phone')).trim())
      const response = await fetch(url)
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Order could not be found.')
      state.trackedOrder = result.order
      render()
    } catch (error) {
      errorElement.textContent = error.message || 'Order could not be found.'
      errorElement.hidden = false
    } finally {
      if (submitButton.isConnected) submitButton.disabled = false
    }
    return
  }
  if (event.target.id === 'product-review-form') {
    event.preventDefault()
    const form = event.target
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    try {
      const review = Object.fromEntries(new FormData(form))
      const response = await fetch(`${API_BASE_URL}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...review, sku: form.dataset.reviewSku }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Review could not be submitted.')
      form.reset()
      showToast(result.message || 'Review submitted for approval')
    } catch (error) {
      showToast(error.message || 'Review could not be submitted.', 'error')
    } finally {
      submitButton.disabled = false
    }
    return
  }
  if (event.target.matches('[data-admin-order-form]')) {
    event.preventDefault()
    const form = event.target
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/orders/${encodeURIComponent(form.dataset.orderId)}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${state.admin.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fulfillmentStatus: form.elements.fulfillmentStatus.value,
          trackingReference: form.elements.trackingReference.value.trim(),
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Order status could not be saved.')
      state.adminImagesLoaded = false
      await loadAdminImages()
      showToast('Order status saved')
    } catch (error) {
      showToast(error.message || 'Order status could not be saved.', 'error')
    } finally {
      submitButton.disabled = false
    }
    return
  }
  if (event.target.id === 'admin-login-form') {
    event.preventDefault()
    const formData = Object.fromEntries(new FormData(event.target))
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Admin login failed.')
      state.admin = result
      state.adminImages = []
      state.adminProducts = []
      state.adminPhotoStories = []
      state.adminImagesLoaded = false
      saveState()
      render()
      showToast('Welcome, admin')
    } catch (error) {
      showToast(error.message || 'Admin login failed.', 'error')
    }
    return
  }
  if (event.target.id === 'admin-content-form') {
    event.preventDefault()
    const form = event.target
    const formData = new FormData(form)
    const storyParagraphs = (field) => String(formData.get(field) || '').split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
    const storyOfferings = String(formData.get('storyOfferings') || '').split(/\r?\n/).map((line) => {
      const separator = line.indexOf('|')
      return {
        title: (separator < 0 ? line : line.slice(0, separator)).trim(),
        description: separator < 0 ? '' : line.slice(separator + 1).trim(),
      }
    }).filter((item) => item.title || item.description)
    const allSections = ['hero','stories','categories','products','himachal','combos','why','reviews','delivery']
    const visibleSections = new Set(formData.getAll('visibleSection'))
    const navigation = []
    for (const input of [...form.querySelectorAll('[name^="navLabel"]')]) {
      const suffix = input.name.replace('navLabel', '')
      const path = formData.get(`navPath${suffix}`)
      if (input.value.trim() && path?.trim()) navigation.push({ label: input.value.trim(), path: path.trim() })
    }
    const customBlocks = [...form.querySelectorAll('.admin-content-block')].map((row, index) => {
      const titleInput = row.querySelector('[name^="blockTitle"]')
      const textInput = row.querySelector('[name^="blockText"]')
      const imageInput = row.querySelector('[name^="blockImage"]')
      const pathInput = row.querySelector('[name^="blockPath"]')
      const buttonInput = row.querySelector('[name^="blockButton"]')
      const enabledInput = row.querySelector('[name^="blockEnabled"]')
      return {
        id: `custom-${index}`,
        type: 'text',
        title: titleInput?.value || '',
        text: textInput?.value || '',
        image: imageInput?.value || '',
        path: pathInput?.value || '',
        buttonLabel: buttonInput?.value || '',
        enabled: enabledInput?.checked !== false,
      }
    })
    const pageSections = Object.fromEntries([...form.querySelectorAll('[data-page-section-list]')].map((list) => [
      list.dataset.pageSectionList,
      [...list.querySelectorAll('[data-page-section-row]')].map((row) => {
        const type = row.querySelector('[name="pageSectionType"]').value
        return {
          id: row.dataset.sectionId,
          type,
          eyebrow: row.querySelector('[name="pageSectionEyebrow"]').value.trim(),
          heading: row.querySelector('[name="pageSectionHeading"]').value.trim(),
          text: row.querySelector('[name="pageSectionText"]').value.trim(),
          items: type === 'gallery' ? [...row.querySelectorAll('[data-page-media-row]')].map((item) => ({
            id: item.dataset.mediaItemId || crypto.randomUUID(),
            kind: item.querySelector('[name="pageMediaKind"]').value,
            label: item.querySelector('[name="pageMediaLabel"]').value.trim(),
            title: item.querySelector('[name="pageMediaTitle"]').value.trim(),
            description: item.querySelector('[name="pageMediaDescription"]').value.trim(),
            src: item.querySelector('[name="pageMediaUrl"]').value.trim(),
            poster: item.querySelector('[name="pageMediaPoster"]').value.trim(),
            alt: item.querySelector('[name="pageMediaAlt"]').value.trim(),
            mediaId: item.querySelector('[name="pageMediaId"]').value.trim(),
            mimeType: item.querySelector('[name="pageMediaMimeType"]').value.trim(),
          })).filter((item) => item.title || item.src) : [],
        }
      }),
    ]))
    const content = {
      ...(state.adminContent || {}),
      brandName: formData.get('brandName'),
      footerText: formData.get('footerText'),
      whatsappNumber: formData.get('whatsappNumber'),
      whatsappDefaultMessage: formData.get('whatsappDefaultMessage'),
      instagramUrl: formData.get('instagramUrl'),
      facebookUrl: formData.get('facebookUrl'),
      navigation,
      hiddenHomeSections: allSections.filter((section) => !visibleSections.has(section)),
      home: {
        ...(state.adminContent?.home || {}),
        eyebrow: formData.get('homeEyebrow'),
        title: formData.get('homeTitle'),
        description: formData.get('homeDescription'),
        assurance: formData.get('homeAssurance'),
        origin: formData.get('homeOrigin'),
      },
      about: {
        ...(state.adminContent?.about || {}),
        eyebrow: formData.get('aboutEyebrow'),
        title: formData.get('aboutTitle'),
        paragraphs: String(formData.get('aboutParagraphs') || '').split(/\r?\n/).map((item) => item.trim()).filter(Boolean),
        highlights: [...form.querySelectorAll('[data-about-highlight-row]')].map((row) => ({
          title: row.querySelector('[name="aboutHighlightTitle"]').value.trim(),
          description: row.querySelector('[name="aboutHighlightDescription"]').value.trim(),
          fallback: row.querySelector('[name="aboutHighlightFallback"]').value.trim(),
          imageTarget: row.querySelector('[name="aboutHighlightImageTarget"]').value.trim(),
        })).filter((item) => item.title || item.description),
      },
      story: {
        ...(state.adminContent?.story || defaultStoryContent),
        title: formData.get('storyTitle'),
        subtitle: formData.get('storySubtitle'),
        introduction: storyParagraphs('storyIntroduction'),
        meaningTitle: formData.get('storyMeaningTitle'),
        meaning: storyParagraphs('storyMeaning'),
        offeringsTitle: formData.get('storyOfferingsTitle'),
        offeringsIntroduction: formData.get('storyOfferingsIntroduction'),
        offerings: storyOfferings,
        visionTitle: formData.get('storyVisionTitle'),
        vision: storyParagraphs('storyVision'),
        moreTitle: formData.get('storyMoreTitle'),
        more: storyParagraphs('storyMore'),
        closing: formData.get('storyClosing'),
        tagline: formData.get('storyTagline'),
      },
      blog: {
        ...(state.adminContent?.blog || defaultBlogContent),
        title: formData.get('blogTitle'),
        subtitle: formData.get('blogSubtitle'),
        welcome: formData.get('blogWelcome'),
        introduction: storyParagraphs('blogIntroduction'),
        callout: formData.get('blogCallout'),
        storiesTitle: formData.get('blogStoriesTitle'),
        stories: [...form.querySelectorAll('[data-blog-story-row]')].map((row) => ({
          title: row.querySelector('[name="blogStoryTitle"]').value.trim(),
          description: row.querySelector('[name="blogStoryDescription"]').value.trim(),
          image: row.querySelector('[name="blogStoryImage"]').value.trim(),
          imageAlt: row.querySelector('[name="blogStoryImageAlt"]').value.trim(),
        })).filter((item) => item.title || item.description).slice(0, 50),
        promiseTitle: formData.get('blogPromiseTitle'),
        promise: formData.get('blogPromise'),
        closing: formData.get('blogClosing'),
      },
      farm: {
        ...(state.adminContent?.farm || {}),
        eyebrow: formData.get('farmEyebrow'),
        title: formData.get('farmTitle'),
        description: formData.get('farmDescription'),
        shopLabel: formData.get('farmShopLabel'),
      },
      pages: pageSections,
      contact: {
        ...(state.adminContent?.contact || {}),
        title: formData.get('contactTitle'),
        email: formData.get('contactEmail'),
        phone: formData.get('contactPhone'),
        address: formData.get('contactAddress'),
      },
      customBlocks,
    }
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/content`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${state.admin.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Website content could not be saved.')
      state.adminContent = result.content
      state.siteContent = result.content
      await loadCatalogImages()
      render()
      showToast('Website content saved')
    } catch (error) {
      showToast(error.message || 'Website content could not be saved.', 'error')
    } finally {
      submitButton.disabled = false
    }
    return
  }
  if (event.target.id === 'admin-photo-story-form') {
    event.preventDefault()
    const form = event.target
    const formData = new FormData(form)
    const file = formData.get('image')
    if (!(file instanceof File) || !file.size) {
      showToast('Select an image to upload.', 'error')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Images must be 2 MB or smaller.', 'error')
      return
    }
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    try {
      const storyDetails = new URLSearchParams({
        title: formData.get('title'),
        label: formData.get('label'),
        description: formData.get('description'),
      })
      const response = await fetch(`${API_BASE_URL}/api/admin/photo-stories?${storyDetails}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.admin.token}`,
          'Content-Type': file.type,
        },
        body: file,
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Photo story could not be added.')
      form.reset()
      state.adminImagesLoaded = false
      await loadCatalogImages()
      await loadAdminImages()
      showToast('Photo story added')
    } catch (error) {
      showToast(error.message || 'Photo story could not be added.', 'error')
    } finally {
      submitButton.disabled = false
    }
    return
  }
  if (event.target.id === 'admin-product-create-form') {
    event.preventDefault()
    const form = event.target
    const formData = new FormData(form)
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/products`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.admin.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.get('name'),
          info: formData.get('info'),
          priceInRupees: Number(formData.get('priceInRupees')),
          categorySlug: formData.get('categorySlug'),
          availableQuantity: Number(formData.get('availableQuantity')),
          variants: formData.get('variants') || undefined,
          ...productDetailsFromForm(formData),
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Product could not be added.')
      form.reset()
      await loadCatalogImages()
      state.adminImagesLoaded = false
      await loadAdminImages()
      showToast('Product added')
    } catch (error) {
      showToast(error.message || 'Product could not be added.', 'error')
    } finally {
      submitButton.disabled = false
    }
    return
  }
  if (event.target.matches('[data-admin-product-form]')) {
    event.preventDefault()
    const form = event.target
    const formData = new FormData(form)
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/products/${encodeURIComponent(form.dataset.sku)}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${state.admin.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.get('name'),
          info: formData.get('info'),
          priceInRupees: Number(formData.get('priceInRupees')),
          isAvailable: formData.has('isAvailable'),
          availableQuantity: Number(formData.get('availableQuantity')),
          variants: formData.get('variants') || undefined,
          ...productDetailsFromForm(formData),
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Product could not be updated.')
      await loadCatalogImages()
      state.adminImagesLoaded = false
      await loadAdminImages()
      showToast('Product updated')
    } catch (error) {
      showToast(error.message || 'Product could not be updated.', 'error')
    } finally {
      submitButton.disabled = false
    }
    return
  }
  if (event.target.matches('[data-admin-image-form]')) {
    event.preventDefault()
    const form = event.target
    const formData = new FormData(form)
    const file = formData.get('image')
    if (!(file instanceof File) || !file.size) {
      showToast('Select an image to upload.', 'error')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Images must be 2 MB or smaller.', 'error')
      return
    }
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/images?target=${encodeURIComponent(form.dataset.target)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.admin.token}`,
          'Content-Type': file.type,
        },
        body: file,
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Image could not be uploaded.')
      form.reset()
      state.adminImagesLoaded = false
      await loadCatalogImages()
      await loadAdminImages()
      showToast('Image uploaded')
    } catch (error) {
      showToast(error.message || 'Image could not be uploaded.', 'error')
    } finally {
      submitButton.disabled = false
    }
    return
  }
  if (event.target.id === 'contact-form') {
    event.preventDefault()
    const form = event.target
    const submitButton = form.querySelector('button[type="submit"]')
    const successMessage = document.querySelector('#contact-success')
    const errorMessage = document.querySelector('#contact-error')
    submitButton.disabled = true
    successMessage.hidden = true
    errorMessage.hidden = true
    try {
      const formData = Object.fromEntries(new FormData(form))
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Your message could not be sent.')
      form.reset()
      successMessage.hidden = false
      showToast('Message sent')
    } catch (error) {
      errorMessage.textContent = error.message || 'Your message could not be sent. Please try again.'
      errorMessage.hidden = false
      showToast(errorMessage.textContent, 'error')
    } finally {
      submitButton.disabled = false
    }
  }
  if (event.target.id === 'order-form') {
    event.preventDefault()
    if (!state.cartItems.length) return
    const form = event.target
    const deliveryErrors = validateCheckoutForm(form, true)
    if (Object.keys(deliveryErrors).length) {
      state.checkoutStep = 2
      render()
      focusFirstCheckoutError()
      return
    }
    const formData = Object.fromEntries(new FormData(form))
    const paymentMethod = formData.paymentMethod
    const submitButton = form.querySelector('button[type="submit"]')
    submitButton.disabled = true
    let checkoutActive = false
    let paymentVerificationStarted = false
    let reservationReleased = false
    let pendingOrder
    let checkoutDetails

    const releasePaymentReservation = async () => {
      if (!pendingOrder || paymentVerificationStarted || reservationReleased) return
      reservationReleased = true
      try {
        const response = await fetch(`${API_BASE_URL}/api/payments/cancel`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: pendingOrder.orderId,
            razorpayOrderId: checkoutDetails.orderId,
            cancellationToken: checkoutDetails.cancellationToken,
          }),
        })
        const result = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(result.error || 'The payment reservation could not be released.')
        if (result.paymentAlreadyCaptured) {
          await completeCheckoutOrder(result.order, `UPI payment received. Order ${result.order.orderId} is confirmed.`)
          return
        }
        try {
          await loadCatalogImages()
        } catch (error) {
          console.error('Cancelled payment stock could not be refreshed:', error)
        }
        showToast('Payment cancelled. Stock is available again.', 'error')
      } catch (error) {
        reservationReleased = false
        showToast(error.message || 'The payment reservation could not be released.', 'error')
      } finally {
        checkoutActive = false
        if (submitButton.isConnected) submitButton.disabled = false
      }
    }

    try {
      if (paymentMethod === 'upi') await loadRazorpayCheckout()
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: readCheckoutCustomer(form),
          items: state.cartItems.map((item) => ({
            sku: item.sku,
            quantity: item.quantity,
            ...(item.variantId ? { variantId: item.variantId } : {}),
          })),
          paymentMethod,
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) {
        if (result.fieldErrors) {
          state.checkoutCustomer = readCheckoutCustomer(form)
          state.checkoutErrors = result.fieldErrors
          state.checkoutFieldTouched = Object.fromEntries(checkoutFieldNames.map((name) => [name, true]))
          state.checkoutStep = 2
          render()
          focusFirstCheckoutError()
        }
        throw new Error(result.error || 'Order could not be placed.')
      }

      const order = result.order
      if (paymentMethod === 'cod') {
        const orderLink = whatsappLink(`Hello PahadiKiltu, I placed COD order ${order.orderId}. Please confirm the delivery details.`)
        await completeCheckoutOrder(order, `Order ${order.orderId} is confirmed with Cash on Delivery.`, orderLink)
        return
      }

      pendingOrder = order
      checkoutDetails = result.checkout
      const checkout = new window.Razorpay({
        key: checkoutDetails.keyId,
        amount: checkoutDetails.amount,
        currency: checkoutDetails.currency,
        name: state.siteContent?.brandName || 'PahadiKiltu',
        description: `Order ${order.orderId}`,
        order_id: checkoutDetails.orderId,
        method: { upi: true, card: false, netbanking: false, wallet: false },
        prefill: { name: order.customerName, contact: order.phone },
        theme: { color: '#124b34' },
        handler: async (payment) => {
          paymentVerificationStarted = true
          try {
            const verifyResponse = await fetch(`${API_BASE_URL}/api/payments/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderId: order.orderId,
                razorpayOrderId: payment.razorpay_order_id,
                razorpayPaymentId: payment.razorpay_payment_id,
                razorpaySignature: payment.razorpay_signature,
              }),
            })
            const verifyResult = await verifyResponse.json().catch(() => ({}))
            if (!verifyResponse.ok) throw new Error(verifyResult.error || 'UPI payment could not be verified.')
            await completeCheckoutOrder(verifyResult.order, `UPI payment received. Order ${order.orderId} is confirmed.`)
          } catch (error) {
            showToast(`${error.message || 'UPI payment could not be verified.'} Contact the store with order ${order.orderId}.`, 'error')
          } finally {
            checkoutActive = false
            if (submitButton.isConnected) submitButton.disabled = false
          }
        },
        modal: {
          ondismiss: () => {
            if (!paymentVerificationStarted) void releasePaymentReservation()
          },
        },
      })
      checkout.on('payment.failed', () => {
        if (!paymentVerificationStarted) void releasePaymentReservation()
      })
      checkoutActive = true
      checkout.open()
    } catch (error) {
      if (pendingOrder && !paymentVerificationStarted) await releasePaymentReservation()
      showToast(error.message || 'Order could not be placed.', 'error')
    } finally {
      if (!checkoutActive && submitButton.isConnected) submitButton.disabled = false
    }
  }
})

async function uploadPageMedia(input, file) {
  const isImage = file.type.startsWith('image/')
  const maximumSize = isImage ? 2 * 1024 * 1024 : 4 * 1024 * 1024
  const row = input.closest('[data-page-media-row]')
  if (!row) return
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm'].includes(file.type)) {
    showToast('Choose a JPEG, PNG, WebP, GIF, MP4, or WebM file.', 'error')
    input.value = ''
    return
  }
  if (file.size > maximumSize) {
    showToast(isImage ? 'Images must be 2 MB or smaller.' : 'Videos must be 4 MB or smaller.', 'error')
    input.value = ''
    return
  }
  input.disabled = true
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/page-media`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${state.admin.token}`,
        'Content-Type': file.type,
      },
      body: file,
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Media file could not be uploaded.')
    row.querySelector('[name="pageMediaKind"]').value = isImage ? 'photo' : 'video'
    row.querySelector('[name="pageMediaUrl"]').value = result.media.url
    row.querySelector('[name="pageMediaId"]').value = result.media.id
    row.querySelector('[name="pageMediaMimeType"]').value = result.media.mimeType
    row.dataset.uploadedUrl = result.media.url
    input.value = ''
    showToast('Media uploaded. Save website content to publish it.')
  } catch (error) {
    showToast(error.message || 'Media file could not be uploaded.', 'error')
  } finally {
    input.disabled = false
  }
}

async function removeManagedImage(target) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/images/${encodeURIComponent(target)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${state.admin.token}` },
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Image could not be removed.')
    state.adminImagesLoaded = false
    await loadCatalogImages()
    await loadAdminImages()
    showToast('Custom image removed')
  } catch (error) {
    showToast(error.message || 'Image could not be removed.', 'error')
  }
}

async function removeCatalogProductAdmin(sku) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/products/${encodeURIComponent(sku)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${state.admin.token}` },
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Product could not be removed.')
    await loadCatalogImages()
    state.adminImagesLoaded = false
    await loadAdminImages()
    showToast('Product removed')
  } catch (error) {
    showToast(error.message || 'Product could not be removed.', 'error')
  }
}

async function removeManagedPhotoStory(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/photo-stories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${state.admin.token}` },
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Photo story could not be removed.')
    state.adminImagesLoaded = false
    await loadCatalogImages()
    await loadAdminImages()
    showToast('Photo story removed')
  } catch (error) {
    showToast(error.message || 'Photo story could not be removed.', 'error')
  }
}

window.addEventListener('popstate', render)
window.addEventListener('focus', () => loadCatalogImages({ renderWhenUnchanged: false }).catch((error) => console.error(error)))
window.setInterval(() => {
  if (document.visibilityState === 'visible') {
    loadCatalogImages({ renderWhenUnchanged: false }).catch((error) => console.error(error))
  }
}, 30000)
render()
loadCatalogImages().catch((error) => console.error(error))
