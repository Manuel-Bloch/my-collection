import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => {
    document.title = '404 – Seite nicht gefunden – Matchpoint'
  }, [])

  return (
    <main className="content-main not-found">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Fehler</p>
          <h1>404 – Seite nicht gefunden</h1>
        </div>
      </section>

      <section className="panel">
        <p>
          Die angeforderte Seite konnte nicht gefunden werden. Möglicherweise
          wurde der Spieleintrag gelöscht oder die Adresse ist nicht korrekt.
        </p>
        <Link className="button" to="/">
          Zurück zur Startseite
        </Link>
      </section>
    </main>
  )
}
