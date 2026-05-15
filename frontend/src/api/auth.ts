const BASE = '/api'

export interface User {
  id: number
  email: string
  name: string
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: 'Request failed' }))
    throw new Error(body.detail ?? 'Request failed')
  }
  return res.json()
}

export function register(email: string, name: string, password: string): Promise<User> {
  return request('/auth/register', { method: 'POST', body: JSON.stringify({ email, name, password }) })
}

export function login(email: string, password: string): Promise<User> {
  return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
}

export function logout(): Promise<{ ok: boolean }> {
  return request('/auth/logout', { method: 'POST' })
}

export function me(): Promise<User> {
  return request('/auth/me')
}
