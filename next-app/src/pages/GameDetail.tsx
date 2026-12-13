import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { loadItemById } from '../lib/items'
import { useItems } from '../components/ItemsProvider'
import NotFound from './NotFound'

export default function GameDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const items = useItems()
  const item = id ? loadItemById(items, id) : undefined

  useEffect(() => {
    if (item) {
      document.title = `Spiel gegen ${item.opponent} – Matchpoint`
    }
  }, [item])

  if (!item) {
    return <NotFound />
  }

  const formattedDate = new Intl.DateTimeFormat('de-DE', {
    dateStyle: 'long',
  }).format(new Date(`${item.date}T00:00:00`))

  const handleDelete = () => {
    if (window.confirm('Soll dieses Spiel wirklich gelöscht werden?')) {
      navigate('/')
    }
  }

  return (
    <main className="content-main match-detail">
      <section className="page-heading">
        <div>
          <p className="eyebrow">
            {formattedDate} · {item.category}
          </p>
          <h1>Spiel gegen {item.opponent}</h1>
        </div>
        <Link className="back-link" to="/">
          Zurück zur Übersicht
        </Link>
      </section>

      <menu className="action-menu">
        <button type="button" className="secondary-button">
          Bearbeiten
        </button>
        <button
          type="button"
          className="danger-button"
          onClick={handleDelete}
        >
          Löschen
        </button>
      </menu>

      <section className="panel">
        <h2>Spielergebnis</h2>
        <div className="versus">
          <figure>
            <img
              src="/images/MyAvatar.webp"
              alt="Illustration meines Spieler-Avatars"
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Ich</figcaption>
          </figure>
          <strong>{item.score}</strong>
          <figure>
            <img
              src="/images/opponent-avatar.svg"
              alt={`Illustration des Avatars von ${item.opponent}`}
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{item.opponent}</figcaption>
          </figure>
        </div>
        <p>Ergebnis: {item.outcome}</p>
      </section>

      <section className="panel">
        <h2>Satzresultate</h2>
        {item.sets.length > 0 ? (
          <ul>
            {item.sets.map((set, index) => (
              <li key={`${item.id}-${index}`}>{set}</li>
            ))}
          </ul>
        ) : (
          <p>Für dieses Spiel wurden keine Satzresultate eingetragen.</p>
        )}
      </section>

      <section className="panel">
        <h2>Was lief gut?</h2>
        <p>{item.notes.wentWell || 'Keine Notiz eingetragen.'}</p>
      </section>

      <section className="panel">
        <h2>Was kann verbessert werden?</h2>
        <p>{item.notes.toImprove || 'Keine Notiz eingetragen.'}</p>
      </section>
    </main>
  )
}
