import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { parseItems, type Item } from '../lib/items'

const ItemsContext = createContext<Item[] | null>(null)

type ItemsProviderProps = {
  children: ReactNode
}

export default function ItemsProvider({ children }: ItemsProviderProps) {
  const [items, setItems] = useState<Item[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadItems() {
      try {
        const response = await fetch('/data/items.json')
        if (!response.ok) {
          throw new Error(`Spieldaten konnten nicht geladen werden (${response.status}).`)
        }

        const loadedItems = parseItems(await response.json())
        if (active) setItems(loadedItems)
      } catch (cause) {
        console.error('Spieldaten konnten nicht geladen werden.', cause)
        if (active) {
          setError('Die Spieldaten konnten nicht geladen werden. Bitte lade die Seite erneut.')
        }
      }
    }

    void loadItems()
    return () => {
      active = false
    }
  }, [])

  if (error) {
    return (
      <main className="content-main">
        <p role="alert">{error}</p>
      </main>
    )
  }

  if (!items) {
    return (
      <main className="content-main">
        <p role="status">Spieldaten werden geladen …</p>
      </main>
    )
  }

  return <ItemsContext.Provider value={items}>{children}</ItemsContext.Provider>
}

export function useItems(): Item[] {
  const items = useContext(ItemsContext)
  if (!items) {
    throw new Error('useItems muss innerhalb eines ItemsProvider verwendet werden.')
  }

  return items
}
