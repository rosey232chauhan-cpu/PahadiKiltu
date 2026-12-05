import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

test('provides editable Our Story defaults and preserves edits while ensuring navigation', async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pahadikiltu-site-content-test-'))
  const originalEnvironment = {
    DATA_DIR: process.env.DATA_DIR,
    NETLIFY: process.env.NETLIFY,
    SITE_ID: process.env.SITE_ID,
  }
  process.env.DATA_DIR = dataDir
  delete process.env.NETLIFY
  delete process.env.SITE_ID

  try {
    const { getSiteContent, saveSiteContent } = await import(`./site-content.js?test=${Date.now()}`)
    const defaults = await getSiteContent()
    assert.equal(defaults.story.title, 'Our Story – PahadiKiltu')
    assert.equal(defaults.story.offerings.length, 5)
    assert.ok(defaults.navigation.some((item) => item.path === '/our-story'))

    await saveSiteContent({
      ...defaults,
      navigation: defaults.navigation.filter((item) => item.path !== '/our-story'),
      story: { ...defaults.story, title: 'Our Mountain Story' },
    })
    const updated = await getSiteContent()
    assert.equal(updated.story.title, 'Our Mountain Story')
    assert.ok(updated.navigation.some((item) => item.path === '/our-story'))
  } finally {
    for (const [key, value] of Object.entries(originalEnvironment)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    fs.rmSync(dataDir, { recursive: true, force: true })
  }
})
