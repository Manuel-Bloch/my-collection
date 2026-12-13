import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ContactMessageInput } from '../lib/messages'

type FieldName = keyof ContactMessageInput
type FormErrors = Record<FieldName, string>
type TouchedFields = Partial<Record<FieldName, boolean>>

const emptyForm: ContactMessageInput = {
  name: '',
  email: '',
  message: '',
}

const emptyErrors: FormErrors = {
  name: '',
  email: '',
  message: '',
}

function validateField(field: FieldName, value: string): string {
  if (field === 'email') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? ''
      : 'Bitte gib eine gültige E-Mail-Adresse ein.'
  }

  return value.trim() ? '' : field === 'name'
    ? 'Bitte gib deinen Namen ein.'
    : 'Bitte gib eine Nachricht ein.'
}

function getApiError(value: unknown): string | undefined {
  if (
    typeof value === 'object' &&
    value !== null &&
    'error' in value &&
    typeof value.error === 'string'
  ) {
    return value.error
  }
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactMessageInput>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>(emptyErrors)
  const [touched, setTouched] = useState<TouchedFields>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [submissionError, setSubmissionError] = useState('')

  useEffect(() => {
    document.title = 'Kontaktformular – Matchpoint'
  }, [])

  const updateField = (field: FieldName, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }))
    setTouched((previous) => ({ ...previous, [field]: true }))
    setErrors((previous) => ({
      ...previous,
      [field]: validateField(field, value),
    }))
    setStatus('idle')
    setSubmissionError('')
  }

  const touchField = (field: FieldName) => {
    setTouched((previous) => ({ ...previous, [field]: true }))
    setErrors((previous) => ({
      ...previous,
      [field]: validateField(field, formData[field]),
    }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FormErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    }
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })

    if (Object.values(nextErrors).some(Boolean)) return

    setStatus('sending')
    setSubmissionError('')

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      })
      let result: unknown
      try {
        result = await response.json()
      } catch {
        throw new Error('Der Server hat eine ungültige Antwort zurückgegeben.')
      }

      if (!response.ok) {
        throw new Error(
          getApiError(result) ?? 'Die Nachricht konnte nicht gesendet werden.',
        )
      }

      setFormData(emptyForm)
      setErrors(emptyErrors)
      setTouched({})
      setStatus('success')
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.name === 'TypeError'
            ? 'Die Nachricht konnte nicht gesendet werden. Bitte prüfe deine Verbindung.'
            : error.message
          : 'Die Nachricht konnte nicht gesendet werden.',
      )
      setStatus('error')
    }
  }

  return (
    <main className="content-main contact-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Nachricht senden</p>
          <h1>Kontaktformular</h1>
        </div>
      </section>

      <section className="form-layout" aria-label="Kontaktformular">
        <form className="form-card" noValidate onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                disabled={status === 'sending'}
                value={formData.name}
                onChange={(event) => updateField('name', event.currentTarget.value)}
                onBlur={() => touchField('name')}
                aria-invalid={Boolean(touched.name && errors.name)}
                aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
              />
              {touched.name && errors.name && (
                <p className="field-error" id="name-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="email">E-Mail</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                disabled={status === 'sending'}
                value={formData.email}
                onChange={(event) => updateField('email', event.currentTarget.value)}
                onBlur={() => touchField('email')}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
              />
              {touched.email && errors.email && (
                <p className="field-error" id="email-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field field-full">
              <label htmlFor="message">Nachricht</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                disabled={status === 'sending'}
                value={formData.message}
                onChange={(event) => updateField('message', event.currentTarget.value)}
                onBlur={() => touchField('message')}
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={
                  touched.message && errors.message ? 'message-error' : undefined
                }
              />
              {touched.message && errors.message && (
                <p className="field-error" id="message-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          <button type="submit" className="primary-button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Wird gesendet …' : 'Nachricht senden'}
          </button>
          {status === 'success' && (
            <p className="form-feedback success" role="status">
              Deine Nachricht wurde gespeichert.
            </p>
          )}
          {status === 'error' && (
            <p className="form-feedback error" role="alert">
              {submissionError}
            </p>
          )}
        </form>

        <p>
          <Link className="back-link" to="/messages">
            Gespeicherte Nachrichten ansehen
          </Link>
        </p>
      </section>
    </main>
  )
}
