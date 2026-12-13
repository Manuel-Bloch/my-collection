export type Category = "Turnier" | "Training" | "Liga"

export type Item = {
  id: string
  date: string
  opponent: string
  category: Category
  score: string
  outcome: "Sieg" | "Niederlage"
  sets: string[]
  notes: {
    wentWell: string
    toImprove: string
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isItem(value: unknown): value is Item {
  if (!isRecord(value) || !isRecord(value.notes)) return false

  return (
    typeof value.id === 'string' &&
    typeof value.date === 'string' &&
    typeof value.opponent === 'string' &&
    (value.category === 'Turnier' ||
      value.category === 'Training' ||
      value.category === 'Liga') &&
    typeof value.score === 'string' &&
    (value.outcome === 'Sieg' || value.outcome === 'Niederlage') &&
    Array.isArray(value.sets) &&
    value.sets.every((set: unknown) => typeof set === 'string') &&
    typeof value.notes.wentWell === 'string' &&
    typeof value.notes.toImprove === 'string'
  )
}

export function parseItems(value: unknown): Item[] {
  if (!Array.isArray(value) || !value.every(isItem)) {
    throw new Error('Die geladenen Spieldaten haben ein ungültiges Format.')
  }

  return value
}

export function loadItemById(items: Item[], id: string): Item | undefined {
  return items.find((item) => item.id === id)
}

export function getStatistics(items: Item[]) {
  const wins = items.filter((i) => i.outcome === "Sieg").length
  const losses = items.length - wins
  const winRate = items.length > 0 ? Math.round((wins / items.length) * 100) : 0

  return {
    total: items.length,
    wins,
    losses,
    winRate,
  }
}

export function getCategoryStats(items: Item[]) {
  const categories: Record<string, { total: number; wins: number; losses: number }> = {}

  items.forEach((item) => {
    if (!categories[item.category]) {
      categories[item.category] = { total: 0, wins: 0, losses: 0 }
    }
    categories[item.category].total++
    if (item.outcome === "Sieg") {
      categories[item.category].wins++
    } else {
      categories[item.category].losses++
    }
  })

  return categories
}
