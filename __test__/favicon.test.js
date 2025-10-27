import { Hoa } from 'hoa'
import { favicon } from '../src/favicon.js'

describe('Favicon middleware for Hoa', () => {
  // Sample base64 favicon (1x1 transparent PNG)
  const sampleBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

  it('should only respond on /favicon.ico', async () => {
    const app = new Hoa()
    app.use(favicon())
    app.use(async (ctx) => {
      ctx.res.body = 'Hello, Hoa!'
    })

    const req = new Request('http://localhost/')
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('Hello, Hoa!')
  })

  it('should return empty favicon with status 200', async () => {
    const app = new Hoa()
    app.use(favicon())

    const req = new Request('http://localhost/favicon.ico')
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toBe('image/x-icon')
    expect(await res.text()).toBe('')
  })

  it('should pass through POST requests', async () => {
    const app = new Hoa()
    app.use(favicon())
    app.use(async (ctx) => {
      ctx.res.body = 'Hello, Hoa!'
    })

    const req = new Request('http://localhost/favicon.ico', { method: 'POST' })
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('Hello, Hoa!')
  })

  it('should send base64 favicon', async () => {
    const app = new Hoa()
    app.use(favicon({ base64: sampleBase64 }))

    const req = new Request('http://localhost/favicon.ico')
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toBe('image/x-icon')

    const buffer = await res.arrayBuffer()
    const expectedBuffer = Uint8Array.from(atob(sampleBase64), c => c.charCodeAt(0))
    expect(new Uint8Array(buffer)).toEqual(expectedBuffer)
  })

  it('should send favicon with custom mime type', async () => {
    const app = new Hoa()
    app.use(favicon({ base64: sampleBase64, mime: 'image/png' }))

    const req = new Request('http://localhost/favicon.ico')
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toBe('image/png')
  })

  it('should set default cache-control headers', async () => {
    const app = new Hoa()
    app.use(favicon())

    const req = new Request('http://localhost/favicon.ico')
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('Cache-Control')).toBe('public, max-age=86400')
  })

  it('should handle HEAD requests', async () => {
    const app = new Hoa()
    app.use(favicon({ base64: sampleBase64 }))

    const req = new Request('http://localhost/favicon.ico', { method: 'HEAD' })
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toBe('image/x-icon')
  })

  describe('options.maxAge', () => {
    it('should set custom max-age', async () => {
      const app = new Hoa()
      app.use(favicon({ maxAge: 5000 }))

      const req = new Request('http://localhost/favicon.ico')
      const res = await app.fetch(req)
      expect(res.status).toBe(200)
      expect(res.headers.get('Cache-Control')).toBe('public, max-age=5000')
    })

    it('should accept 0', async () => {
      const app = new Hoa()
      app.use(favicon({ maxAge: 0 }))

      const req = new Request('http://localhost/favicon.ico')
      const res = await app.fetch(req)
      expect(res.status).toBe(200)
      expect(res.headers.get('Cache-Control')).toBe('public, max-age=0')
    })
  })

  it('should throw error for invalid base64', () => {
    expect(() => {
      favicon({ base64: 'invalid!!!base64' })
    }).toThrow('Invalid base64 favicon data')
  })
})
