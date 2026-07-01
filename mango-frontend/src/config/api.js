import { Capacitor, CapacitorHttp } from '@capacitor/core'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://mangobite.in'

const FALLBACK_API_BASE_URLS = [
  'http://127.0.0.1:7003',
  'http://10.24.157.12:7003',
]
const REQUEST_TIMEOUT_MS = 8000

export async function apiFetch(path, options = {}) {
  const urls = [API_BASE_URL, ...FALLBACK_API_BASE_URLS]
  let lastError

  for (const baseUrl of urls) {
    try {
      const url = `${baseUrl}${path}`
      return Capacitor.isNativePlatform()
        ? await capacitorFetchWithTimeout(url, options)
        : await fetchWithTimeout(url, options)
    } catch (error) {
      lastError = error
    }
  }

  throw lastError
}

async function capacitorFetchWithTimeout(url, options) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => {
      const error = new Error('Request timed out')
      error.name = 'AbortError'
      reject(error)
    }, REQUEST_TIMEOUT_MS)
  })

  return Promise.race([capacitorFetch(url, options), timeout])
}

async function capacitorFetch(url, options) {
  const method = options.method || 'GET'
  const headers = options.headers || {}
  const body = options.body

  const response = await CapacitorHttp.request({
    url,
    method,
    headers,
    data: parseBody(body, headers),
  })

  return {
    ok: response.status >= 200 && response.status < 300,
    status: response.status,
    headers: response.headers || {},
    async text() {
      if (typeof response.data === 'string') return response.data
      if (response.data == null) return ''
      return JSON.stringify(response.data)
    },
  }
}

function parseBody(body, headers) {
  if (!body) return undefined

  const contentType = headers['Content-Type'] || headers['content-type'] || ''
  if (typeof body === 'string' && contentType.includes('application/json')) {
    try {
      return JSON.parse(body)
    } catch {
      return body
    }
  }

  return body
}

function fetchWithTimeout(url, options) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  return fetch(url, {
    ...options,
    signal: controller.signal,
  }).finally(() => clearTimeout(timeoutId))
}

export async function readApiResponse(response) {
  const text = await response.text()

  if (!text) return {}

  try {
    return JSON.parse(text)
  } catch {
    return { message: text }
  }
}

export function getApiErrorMessage(error) {
  if (error instanceof TypeError || error?.name === 'AbortError') {
    return 'Backend not Connected.Allow Firewall Access or Check Backend Status'
  }

  return error?.message || 'Something went wrong'
}
