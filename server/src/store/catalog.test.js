import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeCatalogOverrides } from './catalog.js'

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
