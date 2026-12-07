import crypto from 'node:crypto'
import { Router } from 'express'
import { adjustCatalogStock } from '../store/catalog.js'
import { getOrderById, transitionOrder } from '../store/orders.js'
import {
  fetchRazorpayOrderPayments,
  fetchRazorpayPayment,
  isCapturedPaymentForOrder,
  verifyPaymentSignature,
} from '../services/razorpay.js'
import { notifyOrderEmails } from '../services/order-emails.js'

export function createPaymentsRouter(overrides = {}) {
  const dependencies = {
    adjustCatalogStock,
    fetchRazorpayOrderPayments,
    fetchRazorpayPayment,
    getOrderById,
    isCapturedPaymentForOrder,
    notifyOrderEmails,
    transitionOrder,
    verifyPaymentSignature,
    ...overrides,
  }
  const router = Router()

  async function restorePendingOrder(orderId) {
    try {
      const restored = await dependencies.transitionOrder(orderId, 'cancelling', { status: 'payment_pending' })
      if (restored) return true
      console.error(`Unable to restore pending status for order ${orderId}; its status changed during cancellation.`)
    } catch (error) {
      console.error(`Unable to restore pending status for order ${orderId}:`, error)
    }
    return false
  }

  router.post('/verify', async (req, res) => {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body ?? {}
    if (!orderId || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({ error: 'Payment verification details are required.' })
    }
    let existingOrder
    try {
      existingOrder = await dependencies.getOrderById(orderId)
    } catch {
      return res.status(500).json({ error: 'Order could not be loaded.' })
    }
    if (!existingOrder || existingOrder.razorpayOrderId !== razorpayOrderId) {
      return res.status(400).json({ error: 'Payment does not match this order.' })
    }
    if (existingOrder.status !== 'payment_pending') {
      return res.status(409).json({ error: 'This order is no longer awaiting payment.' })
    }
    if (!dependencies.verifyPaymentSignature({
      razorpayOrderId: existingOrder.razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    })) {
      return res.status(400).json({ error: 'Invalid payment signature.' })
    }

    let payment
    try {
      payment = await dependencies.fetchRazorpayPayment(razorpayPaymentId)
    } catch (error) {
      console.error(`Unable to confirm Razorpay payment for order ${orderId}:`, error)
      return res.status(502).json({ error: 'Payment status could not be confirmed. Please contact the store before retrying.' })
    }
    if (!dependencies.isCapturedPaymentForOrder(payment, existingOrder, razorpayPaymentId)) {
      return res.status(409).json({ error: 'Payment is not captured or does not match this order.' })
    }

    let order
    try {
      order = await dependencies.transitionOrder(orderId, 'payment_pending', {
        status: 'paid',
        razorpayPaymentId,
        razorpayOrderId,
        cancellationTokenHash: null,
      })
    } catch {
      return res.status(500).json({ error: 'Payment status could not be saved.' })
    }
    if (!order) {
      return res.status(409).json({ error: 'This order is no longer awaiting payment.' })
    }
    await dependencies.notifyOrderEmails(order)
    return res.json({ success: true, order })
  })

  router.post('/cancel', async (req, res) => {
    const { orderId, razorpayOrderId, cancellationToken } = req.body ?? {}
    if (typeof orderId !== 'string' || typeof razorpayOrderId !== 'string'
      || typeof cancellationToken !== 'string' || !/^[a-f0-9]{64}$/i.test(cancellationToken)) {
      return res.status(400).json({ error: 'Payment cancellation details are required.' })
    }
    let existingOrder
    try {
      existingOrder = await dependencies.getOrderById(orderId)
    } catch {
      return res.status(500).json({ error: 'Order could not be loaded.' })
    }
    if (!existingOrder || existingOrder.razorpayOrderId !== razorpayOrderId || existingOrder.status !== 'payment_pending') {
      return res.status(409).json({ error: 'This order is no longer awaiting payment.' })
    }
    const expectedToken = Buffer.from(existingOrder.cancellationTokenHash || '', 'hex')
    const actualToken = crypto.createHash('sha256').update(cancellationToken).digest()
    if (expectedToken.length !== actualToken.length || !crypto.timingSafeEqual(expectedToken, actualToken)) {
      return res.status(403).json({ error: 'Payment cancellation could not be authorized.' })
    }

    let cancellingOrder
    try {
      cancellingOrder = await dependencies.transitionOrder(orderId, 'payment_pending', { status: 'cancelling' })
    } catch {
      return res.status(500).json({ error: 'Order could not be updated.' })
    }
    if (!cancellingOrder) {
      return res.status(409).json({ error: 'This order is no longer awaiting payment.' })
    }

    let payments
    try {
      const result = await dependencies.fetchRazorpayOrderPayments(razorpayOrderId)
      if (!Array.isArray(result?.items)) throw new Error('Razorpay returned an invalid order payment list.')
      payments = result.items
    } catch (error) {
      console.error(`Unable to confirm Razorpay payment state for order ${orderId}:`, error)
      const restored = await restorePendingOrder(orderId)
      if (!restored) {
        return res.status(500).json({ error: 'Payment state could not be confirmed and the order could not be restored.' })
      }
      return res.status(502).json({ error: 'Payment state could not be confirmed. The order and stock reservation remain pending.' })
    }

    const capturedPayments = payments.filter((payment) => payment.status === 'captured' || payment.captured === true)
    const activePayments = payments.filter((payment) => !['failed', 'refunded'].includes(payment.status))
    if (capturedPayments.length === 1 && activePayments.length === 1
      && dependencies.isCapturedPaymentForOrder(capturedPayments[0], cancellingOrder, capturedPayments[0].id)) {
      let order
      try {
        order = await dependencies.transitionOrder(orderId, 'cancelling', {
          status: 'paid',
          razorpayPaymentId: capturedPayments[0].id,
          cancellationTokenHash: null,
        })
      } catch {
        return res.status(500).json({ error: 'Captured payment status could not be saved.' })
      }
      if (!order) {
        return res.status(409).json({ error: 'Payment was captured, but the order status changed. Please contact the store.' })
      }
      await dependencies.notifyOrderEmails(order)
      return res.json({ order, paymentAlreadyCaptured: true })
    }

    if (activePayments.length > 0) {
      const restored = await restorePendingOrder(orderId)
      if (!restored) {
        return res.status(500).json({ error: 'Payment is still processing and the order could not be restored.' })
      }
      return res.status(409).json({
        error: 'Payment is still processing or needs reconciliation. Stock remains reserved; please contact the store.',
      })
    }

    let stockReleased = false
    try {
      await dependencies.adjustCatalogStock(cancellingOrder.items, 1)
      stockReleased = true
      const order = await dependencies.transitionOrder(orderId, 'cancelling', {
        status: 'cancelled',
        cancellationTokenHash: null,
      })
      if (!order) throw new Error('Cancelled order status could not be saved.')
      return res.json({ order })
    } catch (error) {
      console.error('Unable to release stock for cancelled UPI order:', error)
      if (stockReleased) {
        try {
          await dependencies.adjustCatalogStock(cancellingOrder.items, -1)
        } catch (restoreError) {
          console.error('Unable to re-reserve stock after payment cancellation failed:', restoreError)
        }
      }
      if (!(await restorePendingOrder(orderId))) {
        try {
          const currentOrder = await dependencies.getOrderById(orderId)
          if (currentOrder?.status !== 'cancelled') {
            console.error(`Order ${orderId} remains in an unresolved state after cancellation failed.`)
          }
        } catch (restoreError) {
          console.error(`Unable to inspect order ${orderId} after cancellation failed:`, restoreError)
        }
      }
      return res.status(500).json({ error: 'Product stock could not be released for this cancelled payment.' })
    }
  })

  return router
}

export default createPaymentsRouter()
