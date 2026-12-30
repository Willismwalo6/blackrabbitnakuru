import { Link } from 'react-router-dom'
import { navLinks, site, mapsDirectionsUrl } from '../data/site'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__top">
        <div className="foot__brand">
          <p className="foot__wordmark">Black Rabbit</p>
          <p className="foot__tag">{site.tagline}</p>
          <p className="foot__addr">
            {site.address}
            <br />
            {site.hours}
          </p>
          <a className="foot__phone" href={`tel:+${site.phoneIntl}`}>
            {site.phoneDisplay}
          </a>
        </div>

        <nav className="foot__col" aria-label="Footer">
          <p className="foot__head">Visit</p>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/reservations">Reservations</Link>
            </li>
          </ul>
        </nav>

        <div className="foot__col">
          <p className="foot__head">Follow</p>
          <ul>
            <li>
              <a href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.tiktok} target="_blank" rel="noreferrer">
                TikTok
              </a>
            </li>
            <li>
              <a href={mapsDirectionsUrl} target="_blank" rel="noreferrer">
                Directions
              </a>
            </li>
          </ul>
        </div>

        <div className="foot__col foot__col--wide">
          <p className="foot__head">Find us</p>
          <p className="foot__small">
            Basic Mall, Nakuru. Walk in from the main entrance and take the stairs to the lounge.
          </p>
          <Link to="/reservations" className="btn btn--sm btn--ghost foot__cta">
            Reserve a table
          </Link>
        </div>
      </div>

      <div className="foot__bottom">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="foot__legal">
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms &amp; conditions</Link>
          <Link to="/cookies">Cookie policy</Link>
          <a href={`https://wa.me/${site.phoneIntl}`} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}
