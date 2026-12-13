import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getStatistics } from '../lib/items'
import ItemList from '../components/ItemList'
import { useItems } from '../components/ItemsProvider'

export default function Home() {
  const items = useItems()
  const stats = getStatistics(items)

  useEffect(() => {
    document.title = 'Matchpoint – Tischtennis-Tracker'
  }, [])

  return (
    <main className="dashboard-main">
      <section className="dashboard-heading" aria-labelledby="dashboard-title">
        <div>
          <p className="eyebrow">Mein Dashboard</p>
          <h1 id="dashboard-title">Verfolge deinen Weg nach oben</h1>
        </div>
        <Link className="button addgame-button" to="/items/add">
          <span aria-hidden="true">+</span> Spiel hinzufügen
        </Link>
      </section>

      <section className="overview" aria-label="Spielübersicht">
        <article className="overview-card">
          <p>Gesamte Spiele</p>
          <strong>{stats.total}</strong>
          <span>Letzte Saison</span>
        </article>
        <article className="overview-card">
          <p>Siege</p>
          <strong className="positive">{stats.wins}</strong>
          <span>Davon {stats.winRate} %</span>
        </article>
        <article className="overview-card">
          <p>Niederlagen</p>
          <strong className="negative">{stats.losses}</strong>
          <span>Davon {100 - stats.winRate} %</span>
        </article>
      </section>

      <ItemList />
    </main>
  )
}
