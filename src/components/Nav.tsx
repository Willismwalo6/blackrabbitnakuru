import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, site } from '../data/site'
import { useCart } from '../lib/cart'

function RabbitMark() {
  return (
    <span className="brand__mark" aria-hidden="true">
      BR
    </span>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open])

  return (
    <>
      <header className={`site-head ${open ? 'is-open' : ''}`}>
        <Link to="/" className="brand" aria-label={`${site.name} — home`}>
          <RabbitMark />
          <span className="brand__words">
            <span className="brand__name">Black Rabbit</span>
            <span className="brand__sub">Lounge · Nakuru</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Main">
          <ul className="nav__list">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                >
                  {l.label}
                  {l.to === '/order' && count > 0 && <span className="nav__count">{count}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/reservations" className="btn btn--sm btn--champ nav__reserve">
            Reserve a table
          </Link>
        </nav>

        <button
          type="button"
          className={`burger ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger__label">{open ? 'Close' : 'Menu'}</span>
          <span className="burger__bars" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <div id="mobile-nav" className={`drawer ${open ? 'is-open' : ''}`} hidden={!open}>
        <div className="drawer__inner">
          <ul className="drawer__list">
            {[...navLinks, { to: '/reservations', label: 'Reservations' }].map((l, i) => (
              <li key={l.to} style={{ transitionDelay: `${80 + i * 45}ms` }}>
                <NavLink to={l.to} end={l.to === '/'} className="drawer__link">
                  <span>{l.label}</span>
                  <span className="drawer__arrow" aria-hidden="true">
                    ↗
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="drawer__foot">
            <a href={`tel:+${site.phoneIntl}`} className="drawer__contact">
              {site.phoneDisplay}
            </a>
            <p>{site.address}</p>
            <p>{site.hours}</p>
            <div className="drawer__social">
              <a href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={site.tiktok} target="_blank" rel="noreferrer">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
