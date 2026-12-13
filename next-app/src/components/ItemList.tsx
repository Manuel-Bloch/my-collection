import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useItems } from './ItemsProvider'

export default function ItemList() {
  const [category, setCategory] = useState('')

  const allItems = useItems()
  const filteredItems = category
    ? allItems.filter((item) => item.category === category)
    : allItems

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.currentTarget.value)
  }

  const formatDate = (dateString: string) => {
    return new Date(`${dateString}T00:00:00`).toLocaleDateString('de-DE')
  }

  return (
    <section className="matches-section" aria-labelledby="matches-title">
      <div className="section-toolbar">
        <div>
          <p className="eyebrow">Aktivität</p>
          <h2 id="matches-title">Letzte Einträge</h2>
        </div>
        <div className="filter-control">
          <label htmlFor="filter">Kategorie</label>
          <select
            id="filter"
            value={category}
            onChange={handleFilterChange}
          >
            <option value="">Alle Kategorien</option>
            <option value="Turnier">Turnier</option>
            <option value="Training">Training</option>
            <option value="Liga">Liga</option>
          </select>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <p role="status">Für diese Kategorie gibt es keine Einträge.</p>
      ) : (
        <div className="gridbox" aria-label="Letzte Spiele">
          {filteredItems.map((item) => (
            <article
              className="card"
              data-category={item.category}
              key={item.id}
            >
              <div className="card-info">
                <h2>{item.opponent}</h2>
                <time dateTime={item.date}>
                  {formatDate(item.date)}
                </time>
                <p>{item.category}</p>
                <Link to={`/items/${item.id}`}>Details anzeigen</Link>
              </div>
              <div
                className={`card-result ${
                  item.outcome === 'Sieg' ? 'win' : 'loss'
                }`}
              >
                <strong>{item.score}</strong>
                <span>{item.outcome}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
