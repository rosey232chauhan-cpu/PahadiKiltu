import fs from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { shouldUseNetlifyBlobs } from './persistence.js'

const dataDir = process.env.DATA_DIR || path.join(tmpdir(), 'pahaditokri-data')
const reviewsFile = path.join(dataDir, 'reviews.json')
const useNetlifyBlobs = shouldUseNetlifyBlobs()
let reviewWriteQueue = Promise.resolve()

function withReviewWriteLock(action) {
  const result = reviewWriteQueue.then(action)
  reviewWriteQueue = result.then(() => undefined, () => undefined)
  return result
}

async function readReviews() {
  if (useNetlifyBlobs) {
    const store = getStore({ name: 'pahaditokri-reviews', consistency: 'strong' })
    return (await store.get('reviews', { type: 'json' })) ?? []
  }
  if (!fs.existsSync(reviewsFile)) return []
  const reviews = JSON.parse(fs.readFileSync(reviewsFile, 'utf8'))
  if (!Array.isArray(reviews)) throw new Error('Review data is invalid.')
  return reviews
}

async function writeReviews(reviews) {
  if (useNetlifyBlobs) {
    const store = getStore({ name: 'pahaditokri-reviews', consistency: 'strong' })
    await store.setJSON('reviews', reviews)
    return
  }
  fs.mkdirSync(dataDir, { recursive: true })
  fs.writeFileSync(reviewsFile, JSON.stringify(reviews, null, 2), 'utf8')
}

export async function listReviews({ sku, pendingOnly = false } = {}) {
  const reviews = await readReviews()
  return reviews.filter((review) => (!sku || review.sku === sku) && (!pendingOnly || (review.status || (review.approved ? 'approved' : 'pending')) === 'pending'))
}

export async function listApprovedReviews(sku) {
  return (await listReviews({ sku })).filter((review) => review.approved)
}

export async function createReview(review) {
  return withReviewWriteLock(async () => {
    const reviews = await readReviews()
    const duplicate = reviews.some((entry) => entry.orderId === review.orderId && entry.sku === review.sku)
    if (duplicate) {
      const error = new Error('A review has already been submitted for this product and order.')
      error.code = 'DUPLICATE_REVIEW'
      throw error
    }
    const saved = { id: randomUUID(), ...review, approved: false, status: 'pending', createdAt: new Date().toISOString() }
    reviews.unshift(saved)
    await writeReviews(reviews.slice(0, 5000))
    return saved
  })
}

export async function moderateReview(id, approved) {
  return withReviewWriteLock(async () => {
    const reviews = await readReviews()
    const index = reviews.findIndex((review) => review.id === id)
    if (index < 0) return null
    reviews[index] = {
      ...reviews[index],
      approved,
      status: approved ? 'approved' : 'rejected',
      moderatedAt: new Date().toISOString(),
    }
    await writeReviews(reviews)
    return reviews[index]
  })
}
