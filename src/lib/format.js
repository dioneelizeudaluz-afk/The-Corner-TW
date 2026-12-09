export function formatMT(value) {
  const n = Number(value) || 0
  return n.toLocaleString('pt-PT') + ' MT'
}

export function safeStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* quota exceeded or private mode */
  }
}
