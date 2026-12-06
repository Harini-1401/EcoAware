/** Date helpers that always use the player's *local* calendar day. */

/** Returns a stable YYYY-MM-DD key for the given date (local time). */
export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Today's local date key. */
export function todayKey(): string {
  return toDateKey(new Date())
}

/** True when the stored key refers to a day other than today. */
export function isStaleDateKey(key: string | undefined): boolean {
  if (!key) return true
  return key !== todayKey()
}

/** Deterministic index in [0, length) derived from a seed string. */
export function seededIndex(seed: string, length: number): number {
  if (length <= 0) return 0
  let hash = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash) % length
}

/** Format an ISO timestamp into a friendly local label. */
export function formatActivityTime(timestamp: number): string {
  const date = new Date(timestamp)
  const diff = Date.now() - timestamp
  const minute = 60_000
  const hour = 60 * minute
  const day = 24 * hour

  if (diff < minute) return 'Just now'
  if (diff < hour) return `${Math.floor(diff / minute)}m ago`
  if (diff < day) return `${Math.floor(diff / hour)}h ago`
  if (diff < day * 2) return 'Yesterday'
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** Greeting based on the local hour (used on the home / progress pages). */
export function timeOfDayGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}
