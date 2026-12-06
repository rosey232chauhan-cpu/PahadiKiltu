import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

test('creates and tracks a saved order even when Resend delivery fails', async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pahadikiltu-orders-test-'))
  const keys = ['DATA_DIR', 'NETLIFY', 'SITE_ID', 'RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'ORDER_NOTIFICATION_EMAIL', 'SERVICEABLE_PINCODES']
  const originalEnvironment = Object.fromEntries(keys.map((key) => [key, process.env[key]]))
  const originalFetch = globalThis.fetch
  const originalConsoleError = console.error
  let server
  let emailRequests = 0
  process.env.DATA_DIR = dataDir
  delete process.env.NETLIFY
  delete process.env.SITE_ID
  delete process.env.SERVICEABLE_PINCODES
  process.env.RESEND_API_KEY = 'test-resend-key'
  process.env.RESEND_FROM_EMAIL = 'PahadiKiltu <orders@example.test>'
  process.env.ORDER_NOTIFICATION_EMAIL = 'store@example.test'
  globalThis.fetch = async () => {
    emailRequests += 1
    return { ok: false, status: 503 }
  }
  console.error = () => {}

  try {
    const [{ default: app }, { addCatalogProduct }] = await Promise.all([
      import(`../app.js?orders-test=${Date.now()}`),
      import('../store/catalog.js'),
    ])
    const product = await addCatalogProduct({
      name: 'Test Grain',
      info: 'Test product',
      priceInRupees: 120,
      categorySlug: 'grains',
      availableQuantity: 2,
    })
    server = app.listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
    const baseUrl = `http://127.0.0.1:${server.address().port}`
    const response = await originalFetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: {
          name: 'Asha Thakur',
          phone: '9876543210',
          email: 'asha@example.test',
          pincode: '171201',
          house: 'House 4',
          locality: 'Village Rampur',
          city: 'Kotkhai',
          district: 'Shimla',
          state: 'Himachal Pradesh',
        },
        items: [{ sku: product.sku, quantity: 1 }],
        paymentMethod: 'cod',
      }),
    })
    const created = await response.json()
    assert.equal(response.status, 201)
    assert.equal(created.order.deliveryServiceability, 'unverified')
    assert.equal(emailRequests, 2)

    const trackingResponse = await originalFetch(
      `${baseUrl}/api/orders/${encodeURIComponent(created.order.orderId)}?phone=9876543210`,
    )
    const tracked = await trackingResponse.json()
    assert.equal(trackingResponse.status, 200)
    assert.equal(tracked.order.fulfillmentStatus, 'received')

    const serviceabilityResponse = await originalFetch(`${baseUrl}/api/orders/serviceability?pincode=171201`)
    const serviceability = await serviceabilityResponse.json()
    assert.equal(serviceabilityResponse.status, 200)
    assert.equal(serviceability.status, 'unverified')
  } finally {
    if (server) await new Promise((resolve) => server.close(resolve))
    globalThis.fetch = originalFetch
    console.error = originalConsoleError
    for (const key of keys) {
      if (originalEnvironment[key] === undefined) delete process.env[key]
      else process.env[key] = originalEnvironment[key]
    }
    fs.rmSync(dataDir, { recursive: true, force: true })
  }
})
