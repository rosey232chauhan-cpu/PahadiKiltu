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
