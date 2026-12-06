import assert from 'node:assert/strict'
import test from 'node:test'
import { calculateCartTotals } from './products.js'

const catalog = [{
  slug: 'dried-fruits',
  name: 'Dry Fruits',
  items: [{
    sku: 'dry-fruits-apricot',
    name: 'Apricot',
    priceInRupees: 300,
    price: '₹300/kg',
    availableQuantity: 1.5,
  }],
}, {
  slug: 'grains',
  name: 'Grains',
  items: [{
    sku: 'grains-rice',
    name: 'Rice',
    priceInRupees: 120,
    price: '₹120/kg',
    availableQuantity: 5,
  }],
}, {
  slug: 'pahadi-clothing',
  name: 'Pahadi Clothing',
  items: [{
    sku: 'pahadi-clothing-shawl',
    name: 'Wool Shawl',
    priceInRupees: 1200,
    price: '₹1200/item',
    unit: 'piece',
    variants: [
      { id: 'small-green-wool', size: 'Small', color: 'Forest green', material: 'Wool', priceInRupees: 1200, availableQuantity: 2 },
      { id: 'large-red-wool', size: 'Large', color: 'Earth red', material: 'Wool', priceInRupees: 1500, availableQuantity: 1 },
    ],
  }],
}]

test('calculates pack prices for dry fruit weights including 250 g', () => {
  const quarterKilo = calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 0.25 }], catalog)
  const halfKilo = calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 0.5 }], catalog)
  const oneKilo = calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 1 }], catalog)

  assert.equal(quarterKilo.subtotal, 75)
  assert.equal(halfKilo.subtotal, 150)
  assert.equal(halfKilo.items[0].quantity, 0.5)
  assert.equal(oneKilo.subtotal, 300)
})

test('rejects weights outside 250 g increments and quantities above stock', () => {
  assert.throws(
    () => calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 0.125 }], catalog),
    /250 g increments/,
  )
  assert.throws(
    () => calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 2 }], catalog),
    (error) => error.code === 'OUT_OF_STOCK',
  )
})

test('allows listed grain pack weights but rejects quantities below 1 kg', () => {
  assert.equal(calculateCartTotals([{ sku: 'grains-rice', quantity: 2 }], catalog).subtotal, 240)
  assert.equal(calculateCartTotals([{ sku: 'grains-rice', quantity: 5 }], catalog).subtotal, 600)
  assert.throws(
    () => calculateCartTotals([{ sku: 'grains-rice', quantity: 0.5 }], catalog),
    /1 kg increments/,
  )
})

test('prices clothing by the selected variant and returns its details with the order line', () => {
  const result = calculateCartTotals([{
    sku: 'pahadi-clothing-shawl',
    variantId: 'large-red-wool',
    quantity: 1,
  }], catalog)

  assert.equal(result.subtotal, 1500)
  assert.deepEqual(
    { unit: result.items[0].unit, variantId: result.items[0].variantId, variantLabel: result.items[0].variantLabel },
    { unit: 'piece', variantId: 'large-red-wool', variantLabel: 'Large · Earth red · Wool' },
  )
})

test('requires a valid clothing variant and whole item quantities within its stock', () => {
  assert.throws(
    () => calculateCartTotals([{ sku: 'pahadi-clothing-shawl', quantity: 1 }], catalog),
    /Choose a valid size, colour and material/,
  )
  assert.throws(
    () => calculateCartTotals([{ sku: 'pahadi-clothing-shawl', variantId: 'missing', quantity: 1 }], catalog),
    /Choose a valid size, colour and material/,
  )
  assert.throws(
    () => calculateCartTotals([{ sku: 'pahadi-clothing-shawl', variantId: 'small-green-wool', quantity: 1.5 }], catalog),
    /valid item quantity/,
  )
  assert.throws(
    () => calculateCartTotals([{ sku: 'pahadi-clothing-shawl', variantId: 'large-red-wool', quantity: 2 }], catalog),
    (error) => error.code === 'OUT_OF_STOCK',
  )
})
