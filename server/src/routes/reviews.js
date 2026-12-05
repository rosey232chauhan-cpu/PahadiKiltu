import { Router } from 'express'
import { getProductCatalog } from '../store/catalog.js'
import { getOrderById } from '../store/orders.js'
import { createReview, listApprovedReviews, listReviews } from '../store/reviews.js'

const router = Router()

function normalizedPhone(phone) {
  return String(phone || '').replace(/\D/g, '')
}

function publicReview(review) {
  return {
    displayName: review.displayName,
    title: review.title,
    comment: review.comment,
    rating: review.rating,
    createdAt: review.createdAt,
  }
}

router.get('/', async (_req, res) => {
  try {
    const reviews = await listReviews()
    const summaries = {}
    for (const review of reviews) {
      if (!review.approved) continue
      const summary = summaries[review.sku] || { count: 0, total: 0 }
      summary.count += 1
      summary.total += review.rating
      summaries[review.sku] = summary
    }
    res.json({
      summaries: Object.fromEntries(Object.entries(summaries).map(([sku, summary]) => [
        sku,
        { count: summary.count, average: Math.round((summary.total / summary.count) * 10) / 10 },
      ])),
    })
  } catch (error) {
    console.error('Unable to load public review ratings:', error)
    res.status(500).json({ error: 'Product ratings could not be loaded.' })
  }
})

router.get('/:sku', async (req, res) => {
  try {
    const approved = await listApprovedReviews(req.params.sku)
    const count = approved.length
    const average = count ? Math.round((approved.reduce((sum, review) => sum + review.rating, 0) / count) * 10) / 10 : 0
    res.json({ count, average, reviews: approved.map(publicReview) })
  } catch (error) {
    console.error('Unable to load product reviews:', error)
    res.status(500).json({ error: 'Product reviews could not be loaded.' })
  }
})

router.post('/', async (req, res) => {
  const { sku, orderId, phone, displayName, title, comment } = req.body ?? {}
  const rating = Number(req.body?.rating)
  if (typeof sku !== 'string' || typeof orderId !== 'string' || !sku.trim() || !orderId.trim()) {
    return res.status(400).json({ error: 'Product and order details are required.' })
  }
  if (typeof displayName !== 'string' || !displayName.trim() || displayName.trim().length > 60
    || typeof title !== 'string' || !title.trim() || title.trim().length > 100
    || typeof comment !== 'string' || !comment.trim() || comment.trim().length > 1000
    || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Enter a display name, title, review, and a rating from 1 to 5.' })
  }
  if (normalizedPhone(phone).length < 7 || normalizedPhone(phone).length > 15) {
    return res.status(400).json({ error: 'Enter the phone number used at checkout.' })
  }

  try {
    const [order, categories] = await Promise.all([getOrderById(orderId.trim()), getProductCatalog()])
    if (!order || normalizedPhone(order.phone) !== normalizedPhone(phone)) {
      return res.status(404).json({ error: 'Order could not be verified with those details.' })
    }
    if (!['confirmed', 'paid'].includes(order.status)) {
      return res.status(409).json({ error: 'Reviews can be submitted after an order is confirmed.' })
    }
    const productExists = categories.some((category) => category.items.some((item) => item.sku === sku))
    const productWasOrdered = order.items.some((item) => item.sku === sku)
    if (!productExists || !productWasOrdered) {
      return res.status(400).json({ error: 'This order does not include that product.' })
    }
    const review = await createReview({
      sku,
      orderId: order.orderId,
      displayName: displayName.trim(),
      title: title.trim(),
      comment: comment.trim(),
      rating,
    })
    res.status(201).json({ reviewId: review.id, message: 'Review submitted for store approval.' })
  } catch (error) {
    if (error.code === 'DUPLICATE_REVIEW') return res.status(409).json({ error: error.message })
    console.error('Unable to submit product review:', error)
    res.status(500).json({ error: 'Review could not be submitted.' })
  }
})

export default router
