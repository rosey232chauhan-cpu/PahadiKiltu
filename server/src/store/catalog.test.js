import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import fs from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const dataDir = fs.mkdtempSync(path.join(tmpdir(), 'pahadikiltu-catalog-test-'))
process.env.DATA_DIR = dataDir
delete process.env.NETLIFY
delete process.env.SITE_ID

const { addCatalogProduct, adjustCatalogStock, getProductCatalog, normalizeCatalogOverrides } = await import('./catalog.js')

after(() => {
  fs.rmSync(dataDir, { recursive: true, force: true })
})

test('migrates the legacy catalog by restoring Dried Apricot', () => {
  const saved = {
    schema: 1,
    overrides: { 'fresh-fruits-apple': { availableQuantity: 2 } },
    added: [],
    removed: ['dried-fruits-dried-apricot', 'fresh-fruits-cherry'],
  }

  assert.deepEqual(normalizeCatalogOverrides(saved), {
    schema: 2,
    overrides: { 'fresh-fruits-apple': { availableQuantity: 2 } },
    added: [],
    removed: ['fresh-fruits-cherry'],
  })
})

test('does not re-restore a product removed after catalog migration', () => {
  const saved = {
    schema: 2,
    overrides: {},
    added: [],
    removed: ['dried-fruits-dried-apricot'],
  }

  assert.equal(normalizeCatalogOverrides(saved), saved)
})

test('reserves and restores stock across multiple clothing variants without overwriting either', async () => {
  const product = await addCatalogProduct({
    name: 'Test Shawl',
    info: 'Test clothing product',
    priceInRupees: 1200,
    categorySlug: 'pahadi-clothing',
    availableQuantity: 5,
    unit: 'piece',
    variants: [
      { id: 'small-green-wool', size: 'Small', color: 'Green', material: 'Wool', priceInRupees: 1200, availableQuantity: 2 },
      { id: 'large-red-wool', size: 'Large', color: 'Red', material: 'Wool', priceInRupees: 1500, availableQuantity: 3 },
    ],
  })

  const orderItems = [
    { sku: product.sku, variantId: 'small-green-wool', quantity: 1 },
    { sku: product.sku, variantId: 'large-red-wool', quantity: 2 },
  ]
  await adjustCatalogStock(orderItems, -1)

  let catalog = await getProductCatalog()
  let variants = catalog.find((category) => category.slug === 'pahadi-clothing').items[0].variants
  assert.deepEqual(variants.map((variant) => variant.availableQuantity), [1, 1])

  await adjustCatalogStock(orderItems, 1)
  catalog = await getProductCatalog()
  variants = catalog.find((category) => category.slug === 'pahadi-clothing').items[0].variants
  assert.deepEqual(variants.map((variant) => variant.availableQuantity), [2, 3])
})
