import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const KEY = 'br-cookie-ack-v1'

export default function CookieNotice() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const t = window.setTimeout(() => setShow(true), 2600)
        return () => window.clearTimeout(t)
      }
    } catch {
      /* ignore */
    }
  }, [])

  if (!show) return null

  return (
    <aside className="cookie" aria-label="Cookie notice">
      <p>
        We use browser storage to remember your cart. Read our{' '}
        <Link to="/cookies">cookie policy</Link>.
      </p>
      <div className="cookie__row">
        <button
          type="button"
          className="btn btn--sm btn--champ"
          onClick={() => {
            try {
              localStorage.setItem(KEY, '1')
            } catch {
              /* ignore */
            }
            setShow(false)
          }}
        >
          Accept
        </button>
        <button
          type="button"
          className="cookie__later"
          onClick={() => {
            try {
              localStorage.setItem(KEY, '1')
            } catch {
              /* ignore */
            }
            setShow(false)
          }}
        >
          Dismiss
        </button>
      </div>
    </aside>
  )
}
