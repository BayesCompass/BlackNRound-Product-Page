import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'

const FORM_ENDPOINT = ''
const TO = 'contact@bayescompass.com'

type BookingDialogProps = {
  open: boolean
  onClose: () => void
}

type FormState = {
  name: string
  business: string
  email: string
  phone: string
  country: string
  city: string
  stores: string
  message: string
  consent: boolean
}

const emptyForm: FormState = {
  name: '',
  business: '',
  email: '',
  phone: '',
  country: '',
  city: '',
  stores: '1',
  message: '',
  consent: false,
}

export function BookingDialog({ open, onClose }: BookingDialogProps) {
  const titleId = useId()
  const nameRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState('')
  const [thanks, setThanks] = useState("We've received your request and will email you to set up your demo.")
  const [showThanks, setShowThanks] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => nameRef.current?.focus(), 30)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
      lastFocus.current?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    const required: Array<[keyof FormState, string]> = [
      ['name', 'Your name'],
      ['business', 'Business name'],
      ['email', 'Email'],
      ['country', 'Country'],
    ]
    for (const [key, label] of required) {
      if (!String(form[key]).trim()) {
        setError(`Please fill in: ${label}.`)
        const field = formRef.current?.elements.namedItem(key)
        if (field instanceof HTMLElement) field.focus()
        return
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      const field = formRef.current?.elements.namedItem('email')
      if (field instanceof HTMLElement) field.focus()
      return
    }
    if (!form.consent) {
      setError('Please tick the box so we can contact you.')
      const field = formRef.current?.elements.namedItem('consent')
      if (field instanceof HTMLElement) field.focus()
      return
    }

    const data = {
      Name: form.name.trim(),
      Business: form.business.trim(),
      Email: form.email.trim(),
      Phone: form.phone.trim(),
      Country: form.country.trim(),
      City: form.city.trim(),
      Stores: form.stores,
      Message: form.message.trim(),
    }
    const subject = `Black'N'Round demo request: ${data.Business} (${data.Country})`

    if (!FORM_ENDPOINT) {
      const lines = Object.entries(data)
        .map(([key, value]) => `${key}: ${value || '-'}`)
        .join('\n')
      window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`
      setThanks(
        `Your email app has opened with your details, addressed to ${TO}. Press send and we will get back to you to set up your demo.`,
      )
      setShowThanks(true)
      return
    }

    const body = new FormData()
    Object.entries(data).forEach(([key, value]) => body.append(key, value))
    body.append('_subject', subject)
    body.append('_replyto', data.Email)
    setSending(true)
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('send failed')
      setThanks(`We've received your request and will email you at ${data.Email} to set up your demo.`)
      setShowThanks(true)
      setForm(emptyForm)
    } catch {
      setError(`Sorry, that did not send. Please email us at ${TO}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <div
      className="book-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="book-dialog">
        <div className="book-head">
          <div>
            <h2 id={titleId}>Book a free demo for your store</h2>
            <p>Tell us about your business and we'll set up a demo on your own invoices and price lists.</p>
          </div>
          <button type="button" className="book-close" aria-label="Close" onClick={onClose}>
            <Icon name="close" stroke="#141414" />
          </button>
        </div>
        {!showThanks ? (
          <form ref={formRef} className="book-form" noValidate onSubmit={onSubmit}>
            <div className="book-row">
              <label>
                <span>
                  Your name <span className="req">*</span>
                </span>
                <input
                  ref={nameRef}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                />
              </label>
              <label>
                <span>
                  Business name <span className="req">*</span>
                </span>
                <input
                  name="business"
                  type="text"
                  autoComplete="organization"
                  value={form.business}
                  onChange={(event) => update('business', event.target.value)}
                />
              </label>
            </div>
            <div className="book-row">
              <label>
                <span>
                  Email <span className="req">*</span>
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                />
              </label>
              <label>
                <span>Phone</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                />
              </label>
            </div>
            <div className="book-row">
              <label>
                <span>
                  Country <span className="req">*</span>
                </span>
                <input
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  value={form.country}
                  onChange={(event) => update('country', event.target.value)}
                />
              </label>
              <label>
                <span>City</span>
                <input
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(event) => update('city', event.target.value)}
                />
              </label>
            </div>
            <label>
              Number of stores
              <select name="stores" value={form.stores} onChange={(event) => update('stores', event.target.value)}>
                <option>1</option>
                <option>2 to 5</option>
                <option>6 to 20</option>
                <option>More than 20</option>
              </select>
            </label>
            <label>
              What would you like to see or ask?
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={(event) => update('message', event.target.value)}
              />
            </label>
            <label className="consent">
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={(event) => update('consent', event.target.checked)}
              />
              <span>
                I agree to be contacted about Black'N'Round. See our <Link to="/privacy-policy">privacy policy</Link>.
              </span>
            </label>
            {error ? (
              <p className="book-error" role="alert">
                {error}
              </p>
            ) : null}
            <button type="submit" className="book-submit" disabled={sending}>
              {sending ? 'Sending…' : 'Request my demo'}
            </button>
            <p className="book-note">Your request goes to contact@bayescompass.com.</p>
          </form>
        ) : (
          <div className="book-thanks">
            <h3>Thank you</h3>
            <p>{thanks}</p>
          </div>
        )}
      </div>
    </div>
  )
}
