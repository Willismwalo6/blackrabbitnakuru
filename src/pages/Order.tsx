import { useMemo, useRef, useState } from 'react'
import PageHero from '../components/PageHero'
import SmartImage from '../components/SmartImage'
import { useSeo } from '../lib/seo'
import { useCart } from '../lib/cart'
import { categories, menuItems, money, type Category } from '../data/menu'
import { site, waLink } from '../data/site'

type Filter = 'All' | Category
const filters: Filter[] = ['All', ...categories]

const phoneOk = (raw: string) => /^(?:\+?254|0)(?:7|1)\d{8}$/.test(raw.replace(/[\s-]/g, ''))

export default function Order() {
  useSeo({
    title: 'Order Online | Black Rabbit Lounge, Nakuru',
    description:
      'Build a drinks order from Black Rabbit Lounge in Nakuru. Choose items, set quantities and send a formatted order to the bar on WhatsApp.',
    image: '/media/br-3.jpg',
  })

  const cart = useCart()
  const [filter, setFilter] = useState<Filter>('All')
  const [q, setQ] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState<string | null>(null)
  const cartRef = useRef<HTMLDivElement | null>(null)

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    return menuItems.filter((m) => {
      const inCat = filter === 'All' || m.category === filter
      const inTerm = !term || m.name.toLowerCase().includes(term) || m.category.toLowerCase().includes(term)
      return inCat && inTerm
    })
  }, [filter, q])

  const total = cart.subtotal

  const buildMessage = () => {
    const lines = cart.items.map(
      (l, i) => `${i + 1}. ${l.item.name} × ${l.qty} — ${money(l.item.price * l.qty)}`,
    )
    return [
      'BLACK RABBIT LOUNGE — NEW ORDER',
      '--------------------------------------',
      ...lines,
      '--------------------------------------',
      `Subtotal: ${money(cart.subtotal)}`,
      `Total: ${money(cart.subtotal)}`,
      'Payment: at the bar on collection.',
      '--------------------------------------',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      notes.trim() ? `Special instructions: ${notes.trim()}` : 'Special instructions: None',
      '--------------------------------------',
      'Sent from the Black Rabbit online order page.',
    ].join('\n')
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (cart.count === 0) next.cart = 'Add at least one item to your order.'
    if (!name.trim() || name.trim().length < 2) next.name = 'Add your name.'
    if (!phone.trim()) next.phone = 'Add a phone number so the bar can reach you.'
    else if (!phoneOk(phone)) next.phone = 'Use a Kenyan number, for example 0712 345 678.'
    setErrors(next)
    if (Object.keys(next).length) {
      if (next.cart) cartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const msg = buildMessage()
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setSent(msg)
  }

  return (
    <>
      <PageHero
        image="/media/br-22.jpg"
        title={
          <>
            Order <em>online</em>.
          </>
        }
        intro="Pick from the bar list, set your quantities and send the whole order to us on WhatsApp."
        meta="Sample prices in KSh · pay at the bar"
      />

      <section className="section order-page">
        <div className="wrap order__grid">
          <div className="order__catalog">
            <div className="filters">
              <div className="filters__chips" role="group" aria-label="Filter the order list">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`chip ${filter === f ? 'is-active' : ''}`}
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="search">
                <label htmlFor="order-search" className="visually-hidden">
                  Search the order list
                </label>
                <input
                  id="order-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search items"
                  autoComplete="off"
                />
              </div>
            </div>

            {results.length === 0 ? (
              <div className="empty">
                <h2>No items match.</h2>
                <button
                  type="button"
                  className="btn btn--champ"
                  onClick={() => {
                    setQ('')
                    setFilter('All')
                  }}
                >
                  Reset
                </button>
              </div>
            ) : (
              <ul className="olist">
                {results.map((item) => {
                  const line = cart.lines.find((l) => l.id === item.id)
                  return (
                    <li key={item.id} className={`oline ${!item.available ? 'is-out' : ''}`}>
                      <SmartImage src={item.image} alt={item.name} className="oline__img" />
                      <div className="oline__body">
                        <div className="oline__top">
                          <h3>{item.name}</h3>
                          <p className="oline__price">{money(item.price)}</p>
                        </div>
                        <p className="oline__desc">{item.description}</p>
                        <div className="oline__row">
                          <span className={`oline__avail ${item.available ? 'is-on' : ''}`}>
                            {item.available ? 'Available' : 'Sold out'}
                          </span>
                          {item.available &&
                            (line ? (
                              <div className="stepper" aria-label={`Quantity for ${item.name}`}>
                                <button
                                  type="button"
                                  onClick={() => cart.setQty(item.id, line.qty - 1)}
                                  aria-label={`Decrease ${item.name}`}
                                >
                                  −
                                </button>
                                <output>{line.qty}</output>
                                <button
                                  type="button"
                                  onClick={() => cart.setQty(item.id, line.qty + 1)}
                                  aria-label={`Increase ${item.name}`}
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                className="add add--solid"
                                onClick={() => cart.add(item.id)}
                              >
                                <span>Add</span>
                                <span className="add__icon" aria-hidden="true">
                                  +
                                </span>
                              </button>
                            ))}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <aside className="order__cart" id="cart" ref={cartRef} aria-label="Your order">
            <div className="cart-card">
              <div className="cart-card__head">
                <h2>Your order</h2>
                <span className="cart-card__count">
                  {cart.count} {cart.count === 1 ? 'item' : 'items'}
                </span>
              </div>

              {cart.items.length === 0 ? (
                <div className="cart-empty">
                  <p>Nothing here yet.</p>
                  <p>Add a drink or a plate to begin.</p>
                </div>
              ) : (
                <>
                  <ul className="cart-lines">
                    {cart.items.map((l) => (
                      <li key={l.item.id} className="cart-line">
                        <div className="cart-line__main">
                          <p className="cart-line__name">{l.item.name}</p>
                          <p className="cart-line__unit">{money(l.item.price)} each</p>
                        </div>
                        <div className="stepper stepper--sm">
                          <button
                            type="button"
                            onClick={() => cart.setQty(l.item.id, l.qty - 1)}
                            aria-label={`Decrease ${l.item.name}`}
                          >
                            −
                          </button>
                          <output>{l.qty}</output>
                          <button
                            type="button"
                            onClick={() => cart.setQty(l.item.id, l.qty + 1)}
                            aria-label={`Increase ${l.item.name}`}
                          >
                            +
                          </button>
                        </div>
                        <p className="cart-line__sum">{money(l.item.price * l.qty)}</p>
                        <button
                          type="button"
                          className="cart-line__remove"
                          onClick={() => cart.remove(l.item.id)}
                          aria-label={`Remove ${l.item.name}`}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>

                  <dl className="cart-totals">
                    <div>
                      <dt>Subtotal</dt>
                      <dd>{money(cart.subtotal)}</dd>
                    </div>
                    <div className="cart-totals__total">
                      <dt>Total</dt>
                      <dd>{money(total)}</dd>
                    </div>
                  </dl>
                  <p className="cart-card__note">Payment at the bar. Prices are sample values.</p>

                  {sent ? (
                    <div className="sent sent--tight" role="status">
                      <h3>Order ready to send</h3>
                      <p>Press send in WhatsApp and we will start it.</p>
                      <pre className="sent__preview">{sent}</pre>
                      <a className="btn btn--champ btn--wide" href={waLink(sent)} target="_blank" rel="noreferrer">
                        Open WhatsApp again
                      </a>
                      <button
                        type="button"
                        className="btn btn--ghost btn--wide"
                        onClick={() => {
                          cart.clear()
                          setSent(null)
                        }}
                      >
                        Start a new order
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={submit} noValidate className="form form--cart">
                      {errors.cart && (
                        <p className="field__error" role="alert">
                          {errors.cart}
                        </p>
                      )}
                      <div className={`field ${errors.name ? 'has-error' : ''}`}>
                        <label htmlFor="o-name">Full name</label>
                        <input
                          id="o-name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value)
                            setErrors((x) => ({ ...x, name: '' }))
                          }}
                          autoComplete="name"
                          placeholder="Your name"
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && <p className="field__error" role="alert">{errors.name}</p>}
                      </div>
                      <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                        <label htmlFor="o-phone">Phone number</label>
                        <input
                          id="o-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value)
                            setErrors((x) => ({ ...x, phone: '' }))
                          }}
                          autoComplete="tel"
                          placeholder="0712 345 678"
                          aria-invalid={!!errors.phone}
                        />
                        {errors.phone && <p className="field__error" role="alert">{errors.phone}</p>}
                      </div>
                      <div className="field">
                        <label htmlFor="o-notes">Special instructions</label>
                        <textarea
                          id="o-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Less ice, no garnish, extra napkins…"
                        />
                      </div>
                      <button type="submit" className="btn btn--champ btn--wide">
                        Send order on WhatsApp
                      </button>
                      <p className="form__fine">
                        You will review the order in WhatsApp before sending. {site.phoneDisplay}
                      </p>
                      <button type="button" className="cart-clear" onClick={cart.clear}>
                        Clear order
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>
          </aside>
        </div>

        {cart.count > 0 && (
          <div className="cart-bar">
            <div>
              <strong>{money(total)}</strong>
              <span>
                {cart.count} {cart.count === 1 ? 'item' : 'items'}
              </span>
            </div>
            <a href="#cart" className="btn btn--champ btn--sm">
              View order
            </a>
          </div>
        )}
      </section>
    </>
  )
}
