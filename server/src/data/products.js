import { getProductQuantityStep } from '../services/checkout.js'

export const productCategories = [
  {
    slug: 'fresh-fruits',
    name: 'Fresh Fruits',
    description:
      'Handpicked seasonal fruits packed with natural sweetness and nutrients.',
    image:
      'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        sku: 'fresh-fruits-apple',
        name: 'Apple',
        priceInRupees: 180,
        price: '₹180/kg',
        info: 'Crisp and juicy apples rich in fiber and antioxidants.',
        image:
          'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'fresh-fruits-cherry',
        name: 'Cherry',
        priceInRupees: 520,
        price: '₹520/kg',
        info: 'Sweet-tart cherries ideal for snacking and desserts.',
        image:
          'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'fresh-fruits-plum',
        name: 'Plum',
        priceInRupees: 220,
        price: '₹220/kg',
        info: 'Fresh plums with vibrant taste and natural vitamins.',
        image:
          'https://images.unsplash.com/photo-1596363505729-4190a9506133?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'fresh-fruits-pear',
        name: 'Pear',
        priceInRupees: 210,
        price: '₹210/kg',
        info: 'Soft and refreshing pears with a delicate sweet flavor.',
        image:
          'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    slug: 'dried-fruits',
    name: 'Dry Fruits and Nuts',
    description: 'Sun-dried Himalayan goodness with concentrated flavor and energy.',
    image:
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        sku: 'dried-fruits-almond',
        name: 'Almond',
        priceInRupees: 890,
        price: '₹890/kg',
        info: 'Premium crunchy almonds packed with healthy fats and protein.',
        image:
          'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'dried-fruits-raisin',
        name: 'Raisin',
        priceInRupees: 360,
        price: '₹360/kg',
        info: 'Naturally sweet raisins ideal for daily snacks and desserts.',
        image:
          'https://images.unsplash.com/photo-1586444248888-fb23c3fa56d8?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'dried-fruits-cashew',
        name: 'Cashew',
        priceInRupees: 980,
        price: '₹980/kg',
        info: 'Creamy whole cashews selected from top grade harvest.',
        image:
          'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'dried-fruits-dried-apricot',
        name: 'Dried Apricot',
        priceInRupees: 760,
        price: '₹760/kg',
        info: 'Soft sun-dried apricots rich in minerals and natural sweetness.',
        image:
          'https://images.unsplash.com/photo-1560780551-2c13d9be7a07?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    slug: 'traditional-pulses',
    name: 'Traditional Pulses',
    description: 'Traditional pulses sourced for wholesome everyday meals.',
    image:
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80',
    items: [],
  },
  {
    slug: 'traditional-oils',
    name: 'Traditional Oils',
    description: 'Traditional oils selected for everyday cooking.',
    image:
      'https://images.unsplash.com/photo-1603048719537-8d3f4f8397d5?auto=format&fit=crop&w=1200&q=80',
    items: [],
  },
  {
    slug: 'local-specialities',
    name: 'Local Specialities',
    description: 'Discover local specialities from the Himalayan region.',
    image:
      'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=80',
    items: [],
  },
  {
    slug: 'traditional-foods',
    name: 'Traditional Foods',
    description: 'Explore traditional foods inspired by Himachali kitchens.',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    items: [],
  },
  {
    slug: 'pahadi-clothing',
    name: 'Pahadi Clothing',
    description: 'Discover clothing inspired by the colors and traditions of Himachal.',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80',
    items: [],
  },
  {
    slug: 'traditional-accessories',
    name: 'Traditional Accessories',
    description: 'Explore traditional accessories inspired by Pahadi culture.',
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80',
    items: [],
  },
  {
    slug: 'grains',
    name: 'Grains',
    description: 'Wholesome, naturally grown grains sourced from trusted mountain farms.',
    image:
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        sku: 'grains-brown-rice',
        name: 'Brown Rice',
        priceInRupees: 120,
        price: '₹120/kg',
        info: 'Nutritious whole grain rice with earthy flavor and texture.',
        image:
          'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'grains-quinoa',
        name: 'Quinoa',
        priceInRupees: 340,
        price: '₹340/kg',
        info: 'Protein-rich super grain for salads, bowls, and healthy meals.',
        image:
          'https://images.unsplash.com/photo-1515543904379-3d757afe72e1?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'grains-oats',
        name: 'Oats',
        priceInRupees: 180,
        price: '₹180/kg',
        info: 'High-fiber oats for wholesome breakfast and baking recipes.',
        image:
          'https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'grains-barley',
        name: 'Barley',
        priceInRupees: 140,
        price: '₹140/kg',
        info: 'Traditional grain known for digestive and heart health support.',
        image:
          'https://images.unsplash.com/photo-1631377819268-d716cd61079f?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    slug: 'seeds',
    name: 'Seeds',
    description:
      'Nutrient-dense seeds for daily wellness, freshness, and balanced nutrition.',
    image:
      'https://images.unsplash.com/photo-1603048719537-8d3f4f8397d5?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        sku: 'seeds-chia-seeds',
        name: 'Chia Seeds',
        priceInRupees: 420,
        price: '₹420/kg',
        info: 'Omega-3 rich seeds perfect for smoothies and puddings.',
        image:
          'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'seeds-flax-seeds',
        name: 'Flax Seeds',
        priceInRupees: 260,
        price: '₹260/kg',
        info: 'Heart-friendly seeds with fiber and essential fatty acids.',
        image:
          'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'seeds-sunflower-seeds',
        name: 'Sunflower Seeds',
        priceInRupees: 300,
        price: '₹300/kg',
        info: 'Light and crunchy seeds loaded with vitamin E and minerals.',
        image:
          'https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=1200&q=80',
      },
      {
        sku: 'seeds-pumpkin-seeds',
        name: 'Pumpkin Seeds',
        priceInRupees: 460,
        price: '₹460/kg',
        info: 'Protein-rich green seeds ideal for salads and trail mixes.',
        image:
          'https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
]

const skuIndex = new Map()

for (const category of productCategories) {
  for (const item of category.items) {
    skuIndex.set(item.sku, { ...item, categorySlug: category.slug, categoryName: category.name })
  }
}

export function findProductBySku(sku, categories = productCategories) {
  if (categories === productCategories) return skuIndex.get(sku) ?? null
  for (const category of categories) {
    const product = category.items.find((item) => item.sku === sku)
    if (product) return { ...product, categorySlug: category.slug, categoryName: category.name }
  }
  return null
}

export function calculateCartTotals(lineItems, categories = productCategories) {
  const resolved = []
  let subtotal = 0

  for (const line of lineItems) {
    const product = findProductBySku(line.sku, categories)
    if (!product) {
      throw new Error(`Unknown product: ${line.sku}`)
    }
    if (product.isAvailable === false) {
      const error = new Error(`${product.name} is currently unavailable.`)
      error.code = 'OUT_OF_STOCK'
      throw error
    }
    const quantity = Number(line.quantity)
    const isPiece = product.unit === 'piece'
    const quantityStep = getProductQuantityStep(product)
    const variant = isPiece
      ? product.variants?.find((entry) => entry.id === line.variantId)
      : null
    if (isPiece && !variant) {
      throw new Error(`Choose a valid size, colour and material for ${product.name}.`)
    }
    if (!Number.isFinite(quantity)
      || (isPiece
        ? !Number.isInteger(quantity) || quantity < 1 || quantity > 99
        : quantity < quantityStep || quantity > 99
          || Math.abs(Math.round(quantity / quantityStep) * quantityStep - quantity) > 1e-8)) {
      throw new Error(isPiece
        ? `Choose a valid item quantity for ${product.name}.`
        : `Choose a valid quantity in ${quantityStep === 0.25 ? '250 g' : quantityStep === 1 ? '1 kg' : '500 g'} increments for ${product.name}.`)
    }
    const availableQuantity = Number(isPiece ? variant.availableQuantity : product.availableQuantity) || 0
    if (quantity > availableQuantity) {
      const error = new Error(isPiece
        ? `Only ${availableQuantity} ${availableQuantity === 1 ? 'item' : 'items'} of ${product.name} are available in that variant.`
        : `Only ${availableQuantity} kg of ${product.name} are available.`)
      error.code = 'OUT_OF_STOCK'
      throw error
    }
    const unitPrice = isPiece ? variant.priceInRupees : product.priceInRupees
    const variantLabel = isPiece ? [variant.size, variant.color, variant.material].join(' · ') : ''
    const lineTotal = unitPrice * quantity
    subtotal += lineTotal
    resolved.push({
      sku: product.sku,
      ...(isPiece ? { variantId: variant.id, variantLabel, unit: 'piece' } : { unit: 'kg' }),
      name: product.name,
      categoryName: product.categoryName,
      quantity,
      unitPrice,
      lineTotal,
      image: product.image,
      price: isPiece ? `₹${unitPrice}/item` : product.price,
    })
  }

  const shippingCharge = subtotal > 0 ? 49 : 0
  const gstAmount = Math.round(subtotal * 0.05 * 100) / 100
  const total = Math.round((subtotal + shippingCharge + gstAmount) * 100) / 100
  const amountPaise = Math.round(total * 100)

  return {
    items: resolved,
    subtotal,
    shippingCharge,
    gstAmount,
    total,
    amountPaise,
  }
}
