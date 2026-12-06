import { useCallback, useEffect, useRef, useState } from 'react'
import { readJSON, writeJSON } from '@/utils/storageUtils'

/**
 * Generic localStorage-backed state hook with safe parsing and immediate
 * persistence. Kept intentionally small — the game state itself is managed by
 * GameContext, which uses the storage utilities directly.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = readJSON<T>(key)
    return stored ?? initialValue
  })

  const keyRef = useRef(key)
  keyRef.current = key

  useEffect(() => {
    writeJSON(keyRef.current, value)
  }, [value])

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => (typeof next === 'function' ? (next as (p: T) => T)(prev) : next))
  }, [])

  return [value, update] as const
}
