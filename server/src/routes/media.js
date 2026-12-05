import { Router } from 'express'
import { findManagedImageById } from '../store/images.js'

const router = Router()

router.get('/:imageId', async (req, res) => {
  try {
    const image = await findManagedImageById(req.params.imageId)
    if (!image) return res.status(404).json({ error: 'Image not found.' })
    const headers = {
      'Content-Type': image.mimeType,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    }
    if (!image.mimeType.startsWith('video/')) {
      res.set({ ...headers, 'Content-Length': image.data.length })
      return res.end(image.data)
    }
    headers['Accept-Ranges'] = 'bytes'
    const range = req.get('range')
    if (!range) {
      res.set({ ...headers, 'Content-Length': image.data.length })
      return res.end(image.data)
    }
    const match = /^bytes=(\d*)-(\d*)$/.exec(range)
    if (!match || (!match[1] && !match[2])) {
      return res.status(416).set({ ...headers, 'Content-Range': `bytes */${image.data.length}` }).end()
    }
    const suffixLength = Number(match[2])
    const start = match[1] ? Number(match[1]) : Math.max(0, image.data.length - suffixLength)
    const requestedEnd = match[1] && match[2] ? Number(match[2]) : image.data.length - 1
    if (start >= image.data.length || requestedEnd < start || !Number.isFinite(start) || !Number.isFinite(requestedEnd)) {
      return res.status(416).set({ ...headers, 'Content-Range': `bytes */${image.data.length}` }).end()
    }
    const end = Math.min(requestedEnd, image.data.length - 1)
    const data = image.data.subarray(start, end + 1)
    res.status(206).set({
      ...headers,
      'Content-Length': data.length,
      'Content-Range': `bytes ${start}-${end}/${image.data.length}`,
    })
    res.end(data)
  } catch (error) {
    console.error('Unable to load image:', error)
    res.status(500).json({ error: 'Image could not be loaded.' })
  }
})

export default router
