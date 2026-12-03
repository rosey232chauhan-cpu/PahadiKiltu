import { setEnvironmentContext } from '@netlify/blobs'
import serverless from 'serverless-http'
import app from '../../server/src/app.js'

const handleRequest = serverless(app, { binary: ['image/*'] })

export async function handler(event, context) {
  const headers = Object.fromEntries(
    Object.entries(event.headers || {}).map(([name, value]) => [name.toLowerCase(), value]),
  )
  if (typeof event.blobs !== 'string') {
    throw new Error('Netlify Blobs context is missing from the function event.')
  }
  const blobsContext = JSON.parse(Buffer.from(event.blobs, 'base64').toString('utf8'))
  if (!headers['x-nf-site-id'] || typeof blobsContext.token !== 'string' || !blobsContext.token) {
    throw new Error('Netlify Blobs site credentials are missing from the function event.')
  }
  setEnvironmentContext({
    apiURL: 'https://api.netlify.com',
    siteID: headers['x-nf-site-id'],
    token: blobsContext.token,
  })
  return handleRequest(event, context)
}
