export function shouldUseNetlifyBlobs(env = process.env) {
  return env.NETLIFY === 'true' || Boolean(env.SITE_ID)
}
