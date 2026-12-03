import assert from 'node:assert/strict'
import test from 'node:test'
import { shouldUseNetlifyBlobs } from './persistence.js'

test('uses Netlify Blobs when the function runtime provides a site ID', () => {
  assert.equal(shouldUseNetlifyBlobs({ SITE_ID: 'site-id' }), true)
})

test('continues to use Netlify Blobs for the Netlify CLI environment', () => {
  assert.equal(shouldUseNetlifyBlobs({ NETLIFY: 'true' }), true)
})

test('uses local storage outside Netlify', () => {
  assert.equal(shouldUseNetlifyBlobs({}), false)
})
