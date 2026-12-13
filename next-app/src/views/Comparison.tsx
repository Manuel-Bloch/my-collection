import { useEffect, useState } from 'react'
import { useItems } from '../components/ItemsProvider'
import type { Item } from '../lib/items'

const MAX_ITEMS = 3

function formatDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString('de-DE')
}

export default function Comparison() {
  const items = useItems()
  const [selectedItems, setSelectedItems] = useState<Item[]>([])

  useEffect(() => {
    document.title = 'Vergleich – Matchpoint'
  }, [])

  const toggleItem = (item: Item) => {
    setSelectedItems((current) => {
      if (current.some((selected) => selected.id === item.id)) {
        return current.filter((selected) => selected.id !== item.id)
      }

      return current.length < MAX_ITEMS ? [...current, item] : current
    })
  }

  const removeItem = (itemId: string) => {
    setSelectedItems((current) => current.filter((item) => item.id !== itemId))
  }

  return (
    <main className="content-main comparison-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Vergleich</p>
          <h1>Vergleiche deine Einträge</h1>
        </div>
      </section>

      <div className="comparison-layout">
        <section className="comparison-picker" aria-labelledby="comparison-picker-title">
          <div className="comparison-section-heading">
            <h2 id="comparison-picker-title">Einträge auswählen</h2>
            <p>Wähle bis zu {MAX_ITEMS} Einträge aus.</p>
          </div>

          <div className="comparison-options">
            {items.map((item) => {
              const selected = selectedItems.some(
                (selectedItem) => selectedItem.id === item.id,
              )
              const locked = !selected && selectedItems.length >= MAX_ITEMS

              return (
                <button
                  className={`comparison-option${selected ? ' is-selected' : ''}`}
                  type="button"
                  key={item.id}
                  aria-pressed={selected}
                  disabled={locked}
                  onClick={() => toggleItem(item)}
                >
                  <span className="comparison-option-heading">
                    <strong>{item.opponent}</strong>
                    {selected && (
                      <span className="comparison-selected-label">✓ Ausgewählt</span>
                    )}
                  </span>
                  <span>
                    {formatDate(item.date)} · {item.category}
                  </span>
                  <span
                    className={`comparison-option-result ${
                      item.outcome === 'Sieg' ? 'win' : 'loss'
                    }`}
                  >
                    {item.score} · {item.outcome}
                  </span>
                  {locked && (
                    <span className="comparison-lock-reason">
                      Maximum erreicht – entferne zuerst einen Eintrag.
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        <section className="comparison-results" aria-labelledby="comparison-results-title">
          <div className="comparison-results-heading">
            <div>
              <p className="eyebrow">Direkt nebeneinander</p>
              <h2 id="comparison-results-title">Vergleich</h2>
            </div>
            {selectedItems.length > 0 && (
              <div className="comparison-actions">
                <span aria-live="polite">
                  {selectedItems.length} / {MAX_ITEMS}
                </span>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setSelectedItems([])}
                >
                  Alles leeren
                </button>
              </div>
            )}
          </div>

          {selectedItems.length === 0 ? (
            <p className="comparison-empty" role="status">
              Wähle bis zu {MAX_ITEMS} Einträge aus der Liste, um ihre Fakten zu
              vergleichen.
            </p>
          ) : (
            <div className="table-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Fakt</th>
                    {selectedItems.map((item) => (
                      <th scope="col" key={item.id}>
                        <span className="comparison-column-heading">
                          {item.opponent}
                          <button
                            className="comparison-remove"
                            type="button"
                            aria-label={`${item.opponent} aus dem Vergleich entfernen`}
                            onClick={() => removeItem(item.id)}
                          >
                            Entfernen
                          </button>
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">ID</th>
                    {selectedItems.map((item) => <td key={item.id}>{item.id}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Datum</th>
                    {selectedItems.map((item) => <td key={item.id}>{formatDate(item.date)}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Gegner</th>
                    {selectedItems.map((item) => <td key={item.id}>{item.opponent}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Kategorie</th>
                    {selectedItems.map((item) => <td key={item.id}>{item.category}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Ergebnis</th>
                    {selectedItems.map((item) => <td key={item.id}>{item.score}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Ausgang</th>
                    {selectedItems.map((item) => (
                      <td
                        key={item.id}
                        className={item.outcome === 'Sieg' ? 'win' : 'loss'}
                      >
                        {item.outcome}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Sätze</th>
                    {selectedItems.map((item) => (
                      <td key={item.id}>{item.sets.length ? item.sets.join(', ') : '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Was lief gut?</th>
                    {selectedItems.map((item) => (
                      <td key={item.id}>{item.notes.wentWell || '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Was kann verbessert werden?</th>
                    {selectedItems.map((item) => (
                      <td key={item.id}>{item.notes.toImprove || '—'}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
