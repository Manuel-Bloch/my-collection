import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddEntry() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    opponent: '',
    date: '',
    category: 'Training' as const,
    score: '',
    outcome: 'Sieg' as const,
    sets: '',
    wentWell: '',
    toImprove: '',
  })

  useEffect(() => {
    document.title = 'Spiel hinzufügen – Matchpoint'
  }, [])

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.currentTarget
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // In a real app, would save to backend/database
    console.log('Form submitted:', formData)
    alert('Spiel wurde hinzugefügt! (Demo-Modus)')
    navigate('/')
  }

  return (
    <main className="content-main add-entry-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Neuer Eintrag</p>
          <h1>Spiel hinzufügen</h1>
        </div>
      </section>

      <section className="panel">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="opponent">Gegner</label>
            <input
              id="opponent"
              name="opponent"
              type="text"
              value={formData.opponent}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Datum</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Kategorie</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Turnier">Turnier</option>
              <option value="Training">Training</option>
              <option value="Liga">Liga</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="score">Ergebnis (z.B. 3:1)</label>
            <input
              id="score"
              name="score"
              type="text"
              placeholder="3:1"
              value={formData.score}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="outcome">Ausgang</label>
            <select
              id="outcome"
              name="outcome"
              value={formData.outcome}
              onChange={handleChange}
            >
              <option value="Sieg">Sieg</option>
              <option value="Niederlage">Niederlage</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="sets">Satzresultate (optional, durch Komma getrennt)</label>
            <input
              id="sets"
              name="sets"
              type="text"
              placeholder="11:8, 9:11, 13:11"
              value={formData.sets}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="wentWell">Was lief gut?</label>
            <textarea
              id="wentWell"
              name="wentWell"
              rows={4}
              value={formData.wentWell}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="toImprove">Was kann verbessert werden?</label>
            <textarea
              id="toImprove"
              name="toImprove"
              rows={4}
              value={formData.toImprove}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="button">
            Speichern
          </button>
        </form>
      </section>
    </main>
  )
}
