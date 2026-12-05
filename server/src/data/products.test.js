import assert from 'node:assert/strict'
import test from 'node:test'
import { calculateCartTotals } from './products.js'

const catalog = [{
  slug: 'dry-fruits',
  name: 'Dry Fruits',
  items: [{
    sku: 'dry-fruits-apricot',
    name: 'Apricot',
    priceInRupees: 300,
    price: '₹300/kg',
    availableQuantity: 1.5,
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

test('calculates pack prices for valid half-kilogram increments', () => {
  const halfKilo = calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 0.5 }], catalog)
  const oneKilo = calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 1 }], catalog)

  assert.equal(halfKilo.subtotal, 150)
  assert.equal(halfKilo.items[0].quantity, 0.5)
  assert.equal(oneKilo.subtotal, 300)
})

test('rejects fractional quantities other than 500 g increments and quantities above stock', () => {
  assert.throws(
    () => calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 0.25 }], catalog),
    /500 g increments/,
  )
  assert.throws(
    () => calculateCartTotals([{ sku: 'dry-fruits-apricot', quantity: 2 }], catalog),
    (error) => error.code === 'OUT_OF_STOCK',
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
