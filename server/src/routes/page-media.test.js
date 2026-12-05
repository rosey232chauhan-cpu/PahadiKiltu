import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

test('admin page media uploads are protected, stream with byte ranges, and clean up when removed', async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pahadikiltu-page-media-test-'))
  const originalEnvironment = {
    DATA_DIR: process.env.DATA_DIR,
    NETLIFY: process.env.NETLIFY,
    SITE_ID: process.env.SITE_ID,
    AUTH_TOKEN_SECRET: process.env.AUTH_TOKEN_SECRET,
    ADMIN_EMAIL: process.env.ADMIN_EMAIL,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
  }
  process.env.DATA_DIR = dataDir
  delete process.env.NETLIFY
  delete process.env.SITE_ID
  process.env.AUTH_TOKEN_SECRET = 'test-secret-with-more-than-thirty-two-characters'
  process.env.ADMIN_EMAIL = 'admin@example.test'
  process.env.ADMIN_PASSWORD = 'test-password-with-more-than-12-characters'

  let server
  try {
    const { default: app } = await import(`../app.js?test=${Date.now()}`)
    server = app.listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
    const baseUrl = `http://127.0.0.1:${server.address().port}`

    const unauthorized = await fetch(`${baseUrl}/api/admin/page-media`, {
      method: 'POST',
      headers: { 'Content-Type': 'video/mp4' },
      body: Buffer.from([0, 0, 0, 16, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d, 0, 0, 0, 0]),
    })
    assert.equal(unauthorized.status, 401)

    const loginResponse = await fetch(`${baseUrl}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }),
    })
    const login = await loginResponse.json()
    assert.equal(loginResponse.status, 200)

    const video = Buffer.from([0, 0, 0, 16, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d, 0, 0, 0, 0])
    const uploadResponse = await fetch(`${baseUrl}/api/admin/page-media`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${login.token}`, 'Content-Type': 'video/mp4' },
      body: video,
    })
    const uploaded = await uploadResponse.json()
    assert.equal(uploadResponse.status, 201)

    const rangeResponse = await fetch(`${baseUrl}${uploaded.media.url}`, { headers: { Range: 'bytes=4-7' } })
    assert.equal(rangeResponse.status, 206)
    assert.equal(rangeResponse.headers.get('content-range'), `bytes 4-7/${video.length}`)
    assert.equal(await rangeResponse.text(), 'ftyp')

    const webm = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x93, 0x42, 0x82, 0x88])
    const webmUploadResponse = await fetch(`${baseUrl}/api/admin/page-media`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${login.token}`, 'Content-Type': 'video/webm' },
      body: webm,
    })
    const webmUploaded = await webmUploadResponse.json()
    assert.equal(webmUploadResponse.status, 201)
    assert.equal(webmUploaded.media.mimeType, 'video/webm')

    const contentResponse = await fetch(`${baseUrl}/api/admin/content`, {
      headers: { Authorization: `Bearer ${login.token}` },
    })
    const { content } = await contentResponse.json()
    content.pages.home.sections.push({
      id: 'temporary-upload-test',
      type: 'gallery',
      heading: 'Temporary test gallery',
      items: [
        { id: 'temporary-video', kind: 'video', title: 'Temporary clip', src: uploaded.media.url, mediaId: uploaded.media.id, mimeType: uploaded.media.mimeType },
        { id: 'temporary-webm', kind: 'video', title: 'Temporary WebM', src: webmUploaded.media.url, mediaId: webmUploaded.media.id, mimeType: webmUploaded.media.mimeType },
      ],
    })
    const saveResponse = await fetch(`${baseUrl}/api/admin/content`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${login.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    })
    assert.equal(saveResponse.status, 200)
    const savedContentResponse = await fetch(`${baseUrl}/api/admin/content`, {
      headers: { Authorization: `Bearer ${login.token}` },
    })
    const savedContent = await savedContentResponse.json()
    assert.deepEqual(savedContent.content.pages.home.sections.at(-1).items.map((item) => item.mimeType), ['video/mp4', 'video/webm'])

    content.pages = savedContent.content.pages
    content.pages.home.sections = content.pages.home.sections.filter((section) => section.id !== 'temporary-upload-test')
    const removeResponse = await fetch(`${baseUrl}/api/admin/content`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${login.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    })
    assert.equal(removeResponse.status, 200)

    const deletedResponse = await fetch(`${baseUrl}${uploaded.media.url}`)
    assert.equal(deletedResponse.status, 404)
  } finally {
    if (server) await new Promise((resolve) => server.close(resolve))
    for (const [key, value] of Object.entries(originalEnvironment)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    fs.rmSync(dataDir, { recursive: true, force: true })
  }
})
