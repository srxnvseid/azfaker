// Mulberry32: small, fast and repeatable. Good for test data, never for passwords or tokens.
export function createRandom(seed) {
  let state = 2166136261
  for (const letter of String(seed)) state = Math.imul(state ^ letter.codePointAt(0), 16777619)
  const next = () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const real = (min, max) => min + next() * (max - min)
  const int = (min, max) => Math.floor(real(min, max + 1))
  const pick = (items) => items[int(0, items.length - 1)]
  const chance = (probability) => next() < probability
  const some = (items, count) => {
    // Copying a long list for a few items is slow, so take random places in it until enough are different.
    if (count * 4 < items.length) {
      const places = new Set()
      while (places.size < count) places.add(int(0, items.length - 1))
      return [...places].map((place) => items[place])
    }
    const rest = [...items]
    return Array.from({ length: Math.min(count, rest.length) }, () => rest.splice(int(0, rest.length - 1), 1)[0])
  }
  const weighted = (items) => {
    let left = next() * items.reduce((sum, [, weight]) => sum + weight, 0)
    return (items.find(([, weight]) => (left -= weight) < 0) ?? items.at(-1))[0]
  }
  return { int, real, pick, chance, some, weighted }
}
