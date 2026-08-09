export interface CacheEntry<T> {
  value: T
  expiresAt: number
}

export function createCache(defaultTtlMs: number) {
  const store = new Map<string, CacheEntry<unknown>>()

  function get<T>(key: string) {
    const entry = store.get(key)
    if (!entry) return undefined

    if (entry.expiresAt <= Date.now()) {
      store.delete(key)
      return undefined
    }

    return entry.value as T
  }

  function set<T>(key: string, value: T, ttlMs = defaultTtlMs) {
    store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs,
    })
  }

  function clear() {
    store.clear()
  }

  return {
    get,
    set,
    clear,
    size: () => store.size,
  }
}
