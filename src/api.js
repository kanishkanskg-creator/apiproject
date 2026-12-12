export const API_BASE_URL = 'https://sece-backend-1-ckfo.onrender.com'

export function getToken() {
  return localStorage.getItem('token')
}

export function setToken(token) {
  localStorage.setItem('token', token)
  window.dispatchEvent(new Event('authchange'))
}

export function clearToken() {
  localStorage.removeItem('token')
  window.dispatchEvent(new Event('authchange'))
}

export function getUserRole() {
  const token = getToken()
  if (!token) return null

  try {
    const payload = token.split('.')[1]
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const decoded = JSON.parse(atob(normalized))
    return decoded.role || null
  } catch {
    clearToken()
    return null
  }
}

export async function apiRequest(path, options = {}) {
  const token = getToken()
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  })

  let data
  try {
    data = await response.json()
  } catch {
    data = {}
  }

  if (!response.ok) {
    const message = data.msg || data.message || `Request failed (${response.status})`
    throw new Error(message)
  }

  return data
}
