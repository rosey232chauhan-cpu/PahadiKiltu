import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isOrderEmailConfigured, sendOrderEmails } from './order-emails.js'

const env = {
  RESEND_API_KEY: 'test-resend-key',
  RESEND_FROM_EMAIL: 'PahadiKiltu <orders@example.test>',
  ORDER_NOTIFICATION_EMAIL: 'store@example.test',
}
const order = {
  orderId: 'PT-TEST1234',
  customerName: 'Asha Thakur',
  phone: '9876543210',
  email: 'asha@example.test',
  address: 'House 4, Village Rampur, Kotkhai, Shimla, Himachal Pradesh, 171201',
  instructions: 'Call on arrival',
  items: [{ name: 'Dry Apricot', quantity: 0.5, unit: 'kg', unitPrice: 760, lineTotal: 380 }],
  subtotal: 380,
  shippingCharge: 49,
  gstAmount: 19,
  total: 448,
  paymentMethod: 'cod',
  status: 'confirmed',
  createdAt: '2026-12-06T12:00:00.000Z',
}

test('requires a Resend key, verified sender, and business notification recipient', () => {
  assert.equal(isOrderEmailConfigured(env), true)
  assert.equal(isOrderEmailConfigured({}), false)
})

test('sends customer and business messages through Resend without exposing credentials in payload', async () => {
  const requests = []
  await sendOrderEmails(order, {
    env,
    fetchImpl: async (url, options) => {
      requests.push({ url, options, body: JSON.parse(options.body) })
      return { ok: true, status: 200 }
    },
  })

  assert.equal(requests.length, 2)
  assert.ok(requests.every(({ url }) => url === 'https://api.resend.com/emails'))
  assert.deepEqual(requests[0].body.to, ['asha@example.test'])
  assert.deepEqual(requests[1].body.to, ['store@example.test'])
  assert.equal(requests[1].body.html.includes('Call on arrival'), true)
  assert.equal(requests[0].body.html.includes('₹448.00'), true)
  assert.equal(requests[0].body.html.includes(env.RESEND_API_KEY), false)
})

test('reports provider failures so callers can log them after retaining the saved order', async () => {
  await assert.rejects(
    sendOrderEmails(order, {
      env,
      fetchImpl: async () => ({ ok: false, status: 503 }),
    }),
    /email delivery failed/,
  )
})
