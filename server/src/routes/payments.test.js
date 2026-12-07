import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import express from 'express'
import test from 'node:test'
import { createPaymentsRouter } from './payments.js'
import { isCapturedPaymentForOrder } from '../services/razorpay.js'

const cancellationToken = 'a'.repeat(64)

function createOrder(overrides = {}) {
  return {
    orderId: 'PT-12345678',
    razorpayOrderId: 'order_test123',
    razorpayAmount: 5000,
    razorpayCurrency: 'INR',
    cancellationTokenHash: crypto.createHash('sha256').update(cancellationToken).digest('hex'),
    status: 'payment_pending',
    items: [{ sku: 'test-product', quantity: 1 }],
    ...overrides,
  }
}

async function createHarness({ order = createOrder(), payment, payments = [] } = {}) {
  const state = { order: { ...order }, payments, stockAdjustments: [], notifications: 0 }
  const app = express()
  app.use(express.json())
  app.use('/api/payments', createPaymentsRouter({
    adjustCatalogStock: async (items, direction) => state.stockAdjustments.push({ items, direction }),
    fetchRazorpayOrderPayments: async () => ({ items: state.payments }),
    fetchRazorpayPayment: async () => payment,
    getOrderById: async () => ({ ...state.order }),
    isCapturedPaymentForOrder,
    notifyOrderEmails: async () => { state.notifications += 1 },
    transitionOrder: async (orderId, expectedStatus, patch) => {
      if (orderId !== state.order.orderId || state.order.status !== expectedStatus) return null
      state.order = { ...state.order, ...patch }
      return { ...state.order }
    },
    verifyPaymentSignature: () => true,
  }))
  const server = app.listen(0, '127.0.0.1')
  await new Promise((resolve) => server.once('listening', resolve))
  return {
    state,
    close: () => new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve())
    }),
    post: async (path, body) => {
      const response = await fetch(`http://127.0.0.1:${server.address().port}/api/payments/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      return { response, body: await response.json() }
    },
  }
}

function capturedPayment(overrides = {}) {
  return {
    id: 'pay_test123',
    order_id: 'order_test123',
    amount: 5000,
    currency: 'INR',
    status: 'captured',
    captured: true,
    ...overrides,
  }
}

test('payment verification refuses a payment that is not captured', async () => {
  const harness = await createHarness({
    payment: capturedPayment({ status: 'authorized', captured: false }),
  })
  try {
    const result = await harness.post('verify', {
      orderId: harness.state.order.orderId,
      razorpayOrderId: harness.state.order.razorpayOrderId,
      razorpayPaymentId: 'pay_test123',
      razorpaySignature: 'valid-signature',
    })
    assert.equal(result.response.status, 409)
    assert.equal(harness.state.order.status, 'payment_pending')
    assert.equal(harness.state.notifications, 0)
  } finally {
    await harness.close()
  }
})

test('payment verification refuses provider amount mismatches', async () => {
  const harness = await createHarness({
    payment: capturedPayment({ amount: 4999 }),
  })
  try {
    const result = await harness.post('verify', {
      orderId: harness.state.order.orderId,
      razorpayOrderId: harness.state.order.razorpayOrderId,
      razorpayPaymentId: 'pay_test123',
      razorpaySignature: 'valid-signature',
    })
    assert.equal(result.response.status, 409)
    assert.equal(harness.state.order.status, 'payment_pending')
  } finally {
    await harness.close()
  }
})

test('payment verification marks a matching captured payment as paid', async () => {
  const harness = await createHarness({ payment: capturedPayment() })
  try {
    const result = await harness.post('verify', {
      orderId: harness.state.order.orderId,
      razorpayOrderId: harness.state.order.razorpayOrderId,
      razorpayPaymentId: 'pay_test123',
      razorpaySignature: 'valid-signature',
    })
    assert.equal(result.response.status, 200)
    assert.equal(harness.state.order.status, 'paid')
    assert.equal(harness.state.order.razorpayPaymentId, 'pay_test123')
    assert.equal(harness.state.notifications, 1)
  } finally {
    await harness.close()
  }
})

test('cancellation records a captured provider payment instead of releasing stock', async () => {
  const harness = await createHarness({ payments: [capturedPayment()] })
  try {
    const result = await harness.post('cancel', {
      orderId: harness.state.order.orderId,
      razorpayOrderId: harness.state.order.razorpayOrderId,
      cancellationToken,
    })
    assert.equal(result.response.status, 200)
    assert.equal(result.body.paymentAlreadyCaptured, true)
    assert.equal(harness.state.order.status, 'paid')
    assert.equal(harness.state.stockAdjustments.length, 0)
    assert.equal(harness.state.notifications, 1)
  } finally {
    await harness.close()
  }
})

test('cancellation keeps stock reserved while a provider payment is unresolved', async () => {
  const harness = await createHarness({
    payments: [{
      ...capturedPayment(),
      status: 'authorized',
      captured: false,
    }],
  })
  try {
    const result = await harness.post('cancel', {
      orderId: harness.state.order.orderId,
      razorpayOrderId: harness.state.order.razorpayOrderId,
      cancellationToken,
    })
    assert.equal(result.response.status, 409)
    assert.equal(harness.state.order.status, 'payment_pending')
    assert.equal(harness.state.stockAdjustments.length, 0)
  } finally {
    await harness.close()
  }
})

test('cancellation releases stock after all provider attempts have failed', async () => {
  const harness = await createHarness({
    payments: [{
      id: 'pay_failed123',
      order_id: 'order_test123',
      amount: 5000,
      currency: 'INR',
      status: 'failed',
      captured: false,
    }],
  })
  try {
    const result = await harness.post('cancel', {
      orderId: harness.state.order.orderId,
      razorpayOrderId: harness.state.order.razorpayOrderId,
      cancellationToken,
    })
    assert.equal(result.response.status, 200)
    assert.equal(harness.state.order.status, 'cancelled')
    assert.equal(harness.state.stockAdjustments.length, 1)
    assert.equal(harness.state.stockAdjustments[0].direction, 1)
  } finally {
    await harness.close()
  }
})
