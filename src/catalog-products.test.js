import assert from 'node:assert/strict'
import test from 'node:test'
import { findKinnauriRajmaProduct } from './catalog-products.js'

test('finds Kinnauri Rajma by its catalog name regardless of casing or spacing', () => {
  const product = { name: '  Kinnauri   Rajma ', sku: 'traditional-pulses-kinnauri-rajma' }
  assert.equal(findKinnauriRajmaProduct([product]), product)
})

test('finds the Rajma catalog item by its stable SKU after a name edit', () => {
  const product = { name: 'Mountain Rajma', sku: 'traditional-pulses-kinnauri-rajma' }
  assert.equal(findKinnauriRajmaProduct([product]), product)
})

test('does not match other Rajma products', () => {
  assert.equal(findKinnauriRajmaProduct([
    { name: 'Rajma', sku: 'traditional-pulses-rajma' },
    { name: 'Kinnauri Rajma Masala', sku: 'traditional-foods-kinnauri-rajma-masala' },
  ]), undefined)
})
