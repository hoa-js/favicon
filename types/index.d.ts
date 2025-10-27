import type { HoaMiddleware } from 'hoa'

export interface FaviconOptions {
  /**
   * Base64 encoded favicon data (without data URI prefix)
   */
  base64?: string
  /**
   * MIME type for Content-Type header
   * @default 'image/x-icon'
   */
  mime?: string
  /**
   * Cache duration in seconds
   * @default 86400
   */
  maxAge?: number
}

export function favicon(options?: FaviconOptions): HoaMiddleware

export default favicon
