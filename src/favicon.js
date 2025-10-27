/**
 * Favicon middleware for Hoa.
 *
 * @param {Object} [options] - Favicon options
 * @param {string} [options.base64] - Base64 encoded favicon data (without data URI prefix)
 * @param {string} [options.mime='image/x-icon'] - MIME type for Content-Type header
 * @param {number} [options.maxAge=86400] - Cache duration in seconds (default: 1 day)
 * @returns {HoaMiddleware} Hoa middleware function
 */
export function favicon (options = {}) {
  const {
    base64,
    mime = 'image/x-icon',
    maxAge = 86400 // 1 day in seconds
  } = options

  // Pre-decode base64 if provided
  let faviconBuffer = null
  if (base64) {
    try {
      // Convert base64 to Uint8Array
      faviconBuffer = Uint8Array.from(atob(base64), c => c.charCodeAt(0))
    } catch (err) {
      throw new Error('Invalid base64 favicon data')
    }
  }

  return async function faviconMiddleware (ctx, next) {
    if (ctx.req.pathname !== '/favicon.ico') {
      return next()
    }
    if (ctx.req.method !== 'GET' && ctx.req.method !== 'HEAD') {
      return next()
    }

    ctx.res.status = 200
    ctx.res.set('Content-Type', mime)
    ctx.res.set('Cache-Control', `public, max-age=${maxAge}`)
    ctx.res.body = faviconBuffer || ''
  }
}

export default favicon
