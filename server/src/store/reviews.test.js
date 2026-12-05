import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

test('stores verified reviews as pending until an administrator approves them', async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pahadikiltu-reviews-test-'))
  const originalEnvironment = {
    DATA_DIR: process.env.DATA_DIR,
    NETLIFY: process.env.NETLIFY,
    SITE_ID: process.env.SITE_ID,
  }
  process.env.DATA_DIR = dataDir
  delete process.env.NETLIFY
  delete process.env.SITE_ID

  try {
    const { createReview, listApprovedReviews, listReviews, moderateReview } = await import(`./reviews.js?test=${Date.now()}`)
    const review = await createReview({
      sku: 'dry-fruits-apricot',
      orderId: 'PT-TEST-ORDER',
      displayName: 'Mountain customer',
      title: 'Tasty',
      comment: 'Good quality.',
      rating: 5,
    })

    assert.equal(review.approved, false)
    assert.equal((await listApprovedReviews(review.sku)).length, 0)
    await assert.rejects(
      createReview({
        sku: review.sku,
        orderId: review.orderId,
        displayName: 'Another name',
        title: 'Repeat',
        comment: 'Duplicate purchase review.',
        rating: 4,
      }),
      (error) => error.code === 'DUPLICATE_REVIEW',
    )
    await moderateReview(review.id, true)
    assert.equal((await listApprovedReviews(review.sku)).length, 1)
    assert.equal((await listReviews({ pendingOnly: true })).length, 0)
  } finally {
    for (const [key, value] of Object.entries(originalEnvironment)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    fs.rmSync(dataDir, { recursive: true, force: true })
  }
})
