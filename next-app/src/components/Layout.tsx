import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <Link
          className="brand"
          to="/"
          aria-label="Matchpoint Startseite"
        >
          <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
            <path d="m19 22 14 14 6-6-14-14" fill="currentColor" />
            <ellipse cx="17" cy="17" rx="11" ry="13" fill="currentColor" />
            <circle
              className="brand-ball"
              cx="37"
              cy="10"
              r="3.5"
              fill="var(--color-accent-hover)"
            />
          </svg>

          <span className="brand-copy">
            <span className="brand-name">MATCHPOINT</span>
            <span className="brand-label">Table Tennis</span>
          </span>
        </Link>

        <nav aria-label="Hauptnavigation">
          <Link to="/">Startseite</Link>
          <Link to="/comparison">Vergleich</Link>
          <Link to="/statistics">Statistik</Link>
          <Link to="/contact">Kontaktformular</Link>
        </nav>
      </header>

      <Outlet />
    </>
  )
}
