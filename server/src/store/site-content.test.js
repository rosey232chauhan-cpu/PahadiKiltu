import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

test('provides editable story and blog defaults and preserves edits while ensuring navigation', async () => {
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
    assert.equal(defaults.blog.title, 'The Pahadi Journal')
    assert.equal(defaults.blog.stories.length, 7)
    assert.equal(defaults.about.highlights.length, 3)
    assert.equal(defaults.pages.home.sections[0].items.length, 8)
    assert.equal(defaults.pages.farm.sections[0].items.length, 8)
    assert.ok(defaults.navigation.some((item) => item.path === '/our-story'))
    assert.ok(defaults.navigation.some((item) => item.path === '/blog'))

    await saveSiteContent({
      ...defaults,
      navigation: defaults.navigation.filter((item) => !['/our-story', '/blog'].includes(item.path)),
      story: { ...defaults.story, title: 'Our Mountain Story' },
      blog: {
        ...defaults.blog,
        title: 'Stories from Home',
        stories: [...defaults.blog.stories, { title: 'A new story', description: 'Added from the editor.' }],
      },
      about: {
        ...defaults.about,
        highlights: [{ ...defaults.about.highlights[0], title: 'A changed highlight' }],
      },
      farm: { ...defaults.farm, title: 'Our Farm Journal' },
      pages: {
        ...defaults.pages,
        home: {
          sections: [
            ...defaults.pages.home.sections,
            {
              id: 'community-gallery',
              type: 'gallery',
              heading: 'Community gallery',
              items: [{ id: 'uploaded-video', kind: 'video', title: 'Harvest clip', src: '/api/media/123', mediaId: 'managed-media-id' }],
            },
          ],
        },
      },
    })
    const updated = await getSiteContent()
    assert.equal(updated.story.title, 'Our Mountain Story')
    assert.equal(updated.blog.title, 'Stories from Home')
    assert.equal(updated.blog.stories.at(-1).title, 'A new story')
    assert.equal(updated.about.highlights[0].title, 'A changed highlight')
    assert.equal(updated.farm.title, 'Our Farm Journal')
    assert.equal(updated.pages.home.sections[1].items[0].mediaId, 'managed-media-id')
    assert.ok(updated.navigation.some((item) => item.path === '/our-story'))
    assert.ok(updated.navigation.some((item) => item.path === '/blog'))
  } finally {
    for (const [key, value] of Object.entries(originalEnvironment)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    fs.rmSync(dataDir, { recursive: true, force: true })
  }
})
