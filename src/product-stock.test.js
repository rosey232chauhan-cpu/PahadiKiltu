import assert from 'node:assert/strict'
import test from 'node:test'
import { getAvailabilityBadge } from './product-stock.js'

test('shows a low-stock warning below 10 kg', () => {
  assert.deepEqual(getAvailabilityBadge(9, false), {
    label: 'Only 9 kg left',
    lowStock: true,
  })
})

test('shows standard availability at 10 kg or more', () => {
  assert.deepEqual(getAvailabilityBadge(10, false), {
    label: '10 kg available',
    lowStock: false,
  })
})

test('formats half-kilogram pack availability clearly', () => {
  assert.deepEqual(getAvailabilityBadge(0.5, false), {
    label: 'Only 500 g left',
    lowStock: true,
  })
})

test('formats quarter-kilogram availability clearly', () => {
  assert.deepEqual(getAvailabilityBadge(0.25, false), {
    label: 'Only 250 g left',
    lowStock: true,
  })
})

test('shows out of stock when unavailable or quantity is zero', () => {
  assert.deepEqual(getAvailabilityBadge(0, false), {
    label: 'Out of stock',
    lowStock: false,
  })
  assert.deepEqual(getAvailabilityBadge(4, true), {
    label: 'Out of stock',
    lowStock: false,
  })
})
