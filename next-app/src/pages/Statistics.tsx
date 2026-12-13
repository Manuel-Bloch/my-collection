import { useEffect } from 'react'
import { getStatistics, getCategoryStats } from '../lib/items'
import { useItems } from '../components/ItemsProvider'

export default function Statistics() {
  const items = useItems()
  const stats = getStatistics(items)
  const categoryStats = getCategoryStats(items)

  useEffect(() => {
    document.title = 'Statistik – Matchpoint'
  }, [])

  return (
    <main className="content-main statistics-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Leistungsübersicht</p>
          <h1>Statistik</h1>
        </div>
      </section>

      <section className="panel">
        <h2>Gesamtübersicht</h2>
        <dl className="stats">
          <div className="stat">
            <dt>Absolvierte Spiele</dt>
            <dd>{stats.total}</dd>
          </div>
          <div className="stat">
            <dt>Gewonnen</dt>
            <dd className="win">{stats.wins}</dd>
          </div>
          <div className="stat">
            <dt>Verloren</dt>
            <dd className="loss">{stats.losses}</dd>
          </div>
          <div className="stat">
            <dt>Gewinnrate</dt>
            <dd>{stats.winRate}%</dd>
          </div>
        </dl>
      </section>

      <section className="panel">
        <h2>Spiele nach Kategorie</h2>
        <div className="table-wrap">
          <table className="stats-table">
            <thead>
              <tr>
                <th scope="col">Kategorie</th>
                <th scope="col">Spiele</th>
                <th scope="col">Gewonnen</th>
                <th scope="col">Verloren</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(categoryStats).map(([category, stats]) => (
                <tr key={category}>
                  <th scope="row">{category}</th>
                  <td>{stats.total}</td>
                  <td>{stats.wins}</td>
                  <td>{stats.losses}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Gesamt</th>
                <td>{stats.total}</td>
                <td>{stats.wins}</td>
                <td>{stats.losses}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </main>
  )
}
