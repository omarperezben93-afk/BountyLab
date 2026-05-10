export function loadFromStorage(key, fallbackValue) {
  try {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : fallbackValue
  } catch {
    return fallbackValue
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage can fail in private browsing or restricted contexts.
  }
}
