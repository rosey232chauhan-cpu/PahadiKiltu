import assert from 'node:assert/strict'
import test from 'node:test'
import { createOrdersCsv, summarizeOrderSales } from './order-report.js'

test('summarizes paid and COD orders for the local day and month', () => {
  const now = new Date(2026, 11, 6, 12)
  const summary = summarizeOrderSales([
    { createdAt: new Date(2026, 11, 6, 8).toISOString(), total: 250, paymentStatus: 'cash on delivery' },
    { createdAt: new Date(2026, 11, 2, 8).toISOString(), total: 350, paymentStatus: 'paid' },
    { createdAt: new Date(2026, 11, 6, 9).toISOString(), total: 99, paymentStatus: 'pending' },
    { createdAt: new Date(2026, 10, 30, 8).toISOString(), total: 500, paymentStatus: 'paid' },
  ], now)

  assert.deepEqual(summary, { todayCount: 1, todayTotal: 250, monthCount: 2, monthTotal: 600 })
})

test('exports item-level rows and protects spreadsheet formula-like values', () => {
  const csv = createOrdersCsv([{
    orderId: 'PT-1',
    customerName: '=CMD()',
    phone: '9876543210',
    email: 'person@example.test',
    items: [{ name: 'Dry Apricot', quantity: 0.25, unit: 'kg', unitPrice: 760, lineTotal: 190 }],
    total: 250,
  }])

  assert.ok(csv.startsWith('\uFEFF'))
  assert.match(csv, /"'=CMD\(\)"/)
  assert.match(csv, /Dry Apricot/)
  assert.match(csv, /190/)
})
