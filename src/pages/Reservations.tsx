import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { useSeo } from '../lib/seo'
import { events } from '../data/events'
import { site, waLink } from '../data/site'

const times = [
  '8:00 AM',
  '10:00 AM',
  '12:00 PM',
  '2:00 PM',
  '4:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
  '10:00 PM',
  '11:00 PM',
]

const occasions = ['Birthday', 'Date night', 'Celebration', 'Other']
const eventTypes = ['Birthday party', 'Private dinner', 'Corporate function', 'Full-room booking', 'Other']

const phoneOk = (raw: string) => {
  const d = raw.replace(/[\s-]/g, '')
  return /^(?:\+?254|0)(?:7|1)\d{8}$/.test(d)
}

const prettyDate = (iso: string) => {
  if (!iso) return ''
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const today = new Date().toISOString().slice(0, 10)

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Reservations() {
  useSeo({
    title: 'Reserve a Table | Black Rabbit Lounge, Nakuru',
    description:
      'Book a table at Black Rabbit Lounge, Basic Mall, Nakuru. Choose your date, time and occasion, then send the request straight to us on WhatsApp.',
    image: '/media/br-2.jpg',
  })

  const [params] = useSearchParams()
  const preselect = events.find((e) => e.id === params.get('event'))

  const [form, setForm] = useState({
    date: preselect?.iso ?? params.get('date') ?? '',
    time: '8:00 PM',
    guests: '2',
    name: '',
    phone: '',
    occasion: preselect ? 'Celebration' : (params.get('occasion') ?? 'Date night'),
    notes: preselect ? `${preselect.title} — ${preselect.date}` : '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState<string | null>(null)

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const message = useMemo(
    () =>
      [
        `BLACK RABBIT LOUNGE — TABLE RESERVATION`,
        `--------------------------------------`,
        `Name: ${form.name.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `Date: ${prettyDate(form.date)}`,
        `Time: ${form.time}`,
        `Guests: ${form.guests}`,
        `Occasion: ${form.occasion}`,
        form.notes.trim() ? `Special requests: ${form.notes.trim()}` : `Special requests: None`,
        `--------------------------------------`,
        `Sent from the Black Rabbit reservations page.`,
      ].join('\n'),
    [form],
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.date) next.date = 'Choose a date.'
    else if (form.date < today) next.date = 'Choose today or a later date.'
    if (!form.time) next.time = 'Choose a time.'
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Add your full name.'
    if (!form.phone.trim()) next.phone = 'Add a phone number so we can confirm.'
    else if (!phoneOk(form.phone)) next.phone = 'Use a Kenyan number, for example 0712 345 678.'
    setErrors(next)
    if (Object.keys(next).length) {
      const first = document.querySelector<HTMLElement>(`.field.has-error input, .field.has-error select, .field.has-error textarea`)
      first?.focus()
      return
    }
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
    setSent(message)
  }

  return (
    <>
      <PageHero
        image="/media/br-2.jpg"
        title={
          <>
            Hold a <em>table</em>.
          </>
        }
        intro="Tell us the night, the number and the occasion. We confirm every table on WhatsApp."
        meta="Basic Mall, Nakuru · open daily 8AM – 12AM"
      />

      <section className="section booking">
        <div className="wrap booking__grid">
          <Reveal className="booking__form">
            <h2 className="display">Reserve a table</h2>
            <p className="booking__lede">
              Reservations are held for 20 minutes past the booked time. For groups above ten,
              message the team directly.
            </p>

            {sent ? (
              <div className="sent" role="status">
                <span className="sent__mark" aria-hidden="true">
                  ✓
                </span>
                <h3>Request ready to send</h3>
                <p>
                  WhatsApp should now be open with your details. Press send there and the team will
                  confirm.
                </p>
                <pre className="sent__preview">{sent}</pre>
                <div className="sent__actions">
                  <a className="btn btn--champ" href={waLink(sent)} target="_blank" rel="noreferrer">
                    Open WhatsApp again
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={() => setSent(null)}>
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="form">
                <div className="form__row form__row--3">
                  <Field id="date" label="Date" error={errors.date}>
                    <input
                      id="date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(e) => set('date', e.target.value)}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'date-error' : undefined}
                    />
                  </Field>
                  <Field id="time" label="Time" error={errors.time}>
                    <select
                      id="time"
                      value={form.time}
                      onChange={(e) => set('time', e.target.value)}
                      aria-invalid={!!errors.time}
                    >
                      {times.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id="guests" label="Guests">
                    <select id="guests" value={form.guests} onChange={(e) => set('guests', e.target.value)}>
                      {Array.from({ length: 12 }).map((_, i) => (
                        <option key={i} value={String(i + 1)}>
                          {i + 1} {i === 0 ? 'guest' : 'guests'}
                        </option>
                      ))}
                      <option value="12+">12+ (group)</option>
                    </select>
                  </Field>
                </div>

                <div className="form__row">
                  <Field id="name" label="Full name" error={errors.name}>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      placeholder="e.g. Amina Wanjiku"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                  </Field>
                  <Field
                    id="phone"
                    label="Phone number"
                    error={errors.phone}
                    hint="We confirm on WhatsApp or by call."
                  >
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      placeholder="0712 345 678"
                      autoComplete="tel"
                      inputMode="tel"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                  </Field>
                </div>

                <fieldset className="occ">
                  <legend>Occasion</legend>
                  <div className="occ__chips">
                    {occasions.map((o) => (
                      <label key={o} className={`chip chip--radio ${form.occasion === o ? 'is-active' : ''}`}>
                        <input
                          type="radio"
                          name="occasion"
                          value={o}
                          checked={form.occasion === o}
                          onChange={() => set('occasion', o)}
                        />
                        <span>{o}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field id="notes" label="Special requests" hint="Optional.">
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => set('notes', e.target.value)}
                    placeholder="Allergies, cake, seating preference, a quiet corner…"
                  />
                </Field>

                <button type="submit" className="btn btn--champ btn--wide">
                  Send reservation on WhatsApp
                </button>
                <p className="form__fine">
                  By sending, you agree to our <a href="/terms">terms</a> and{' '}
                  <a href="/privacy">privacy policy</a>. No payment is taken here.
                </p>
              </form>
            )}
          </Reveal>

          <Reveal delay={120} className="booking__side">
            <div className="side-card">
              <h3>Tonight</h3>
              <p className="side-card__big">8AM – 12AM</p>
              <p>Open every day, including public holidays.</p>
              <hr />
              <h3>Find us</h3>
              <p>
                Basic Mall
                <br />
                Nakuru, Kenya
              </p>
              <hr />
              <h3>Talk to us</h3>
              <p>
                <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>
                <br />
                <a href={waLink('Hello Black Rabbit, I have a question about a booking.')} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </p>
            </div>
            <div className="side-note">
              <h3>Good to know</h3>
              <ul>
                <li>Tables are held for 20 minutes.</li>
                <li>Smart casual. No sportswear after 8PM.</li>
                <li>Guests under 18 must be with a guardian.</li>
                <li>Event nights carry a cover charge.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <PrivateEvents />
    </>
  )
}

function PrivateEvents() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', type: 'Private dinner', guests: '', notes: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState<string | null>(null)

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Add your name.'
    if (!phoneOk(form.phone)) next.phone = 'Use a valid Kenyan number.'
    if (!form.date) next.date = 'Choose a date.'
    setErrors(next)
    if (Object.keys(next).length) return

    const msg = [
      'BLACK RABBIT LOUNGE — PRIVATE EVENT ENQUIRY',
      '--------------------------------------',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Preferred date: ${prettyDate(form.date)}`,
      `Event type: ${form.type}`,
      form.guests ? `Guests: ${form.guests}` : `Guests: not stated`,
      form.notes.trim() ? `Details: ${form.notes.trim()}` : `Details: none`,
      '--------------------------------------',
      'Sent from the Black Rabbit reservations page.',
    ].join('\n')
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setSent(msg)
  }

  return (
    <section id="private" className="section section--dark private">
      <div className="wrap private__grid">
        <Reveal className="private__copy">
          <h2 className="display display--light">
            A day, an evening,
            <br />
            <em>the whole room.</em>
          </h2>
          <p className="lede">
            For birthdays, launches, corporate dinners and celebrations that need more than a
            table, we plan the room with you: layout, menu, drinks and music.
          </p>
          <ul className="private__list">
            <li>Reserved area or full buy-out</li>
            <li>Set menu and cocktail packages on request</li>
            <li>Sound and lighting set to your night</li>
            <li>One contact from enquiry to close</li>
          </ul>
          <p className="private__small">
            Send the outline below. The team replies with availability and a proposal.
          </p>
        </Reveal>

        <Reveal delay={120} className="private__form">
          {sent ? (
            <div className="sent sent--dark" role="status">
              <span className="sent__mark" aria-hidden="true">
                ✓
              </span>
              <h3>Enquiry ready</h3>
              <p>Press send in WhatsApp and we will come back to you with options.</p>
              <pre className="sent__preview">{sent}</pre>
              <a className="btn btn--champ" href={waLink(sent)} target="_blank" rel="noreferrer">
                Open WhatsApp again
              </a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="form form--dark">
              <div className="form__row">
                <Field id="p-name" label="Full name" error={errors.name}>
                  <input
                    id="p-name"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </Field>
                <Field id="p-phone" label="Phone number" error={errors.phone}>
                  <input
                    id="p-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    autoComplete="tel"
                    placeholder="0712 345 678"
                  />
                </Field>
              </div>
              <div className="form__row">
                <Field id="p-date" label="Preferred date" error={errors.date}>
                  <input
                    id="p-date"
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => set('date', e.target.value)}
                  />
                </Field>
                <Field id="p-type" label="Event type">
                  <select id="p-type" value={form.type} onChange={(e) => set('type', e.target.value)}>
                    {eventTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id="p-guests" label="Approximate guests">
                <input
                  id="p-guests"
                  type="number"
                  min={1}
                  value={form.guests}
                  onChange={(e) => set('guests', e.target.value)}
                  placeholder="e.g. 30"
                />
              </Field>
              <Field id="p-notes" label="What are you planning?">
                <textarea
                  id="p-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  placeholder="Timing, budget guide, catering, music…"
                />
              </Field>
              <button type="submit" className="btn btn--champ btn--wide">
                Send enquiry on WhatsApp
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
