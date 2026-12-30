import { Link } from 'react-router-dom'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  useSeo({ title: 'Page not found | Black Rabbit Lounge', description: 'That page is not here.' })
  return (
    <section className="notfound">
      <div className="wrap">
        <p className="notfound__code">404</p>
        <h1 className="display display--light">
          This rabbit went <em>elsewhere</em>.
        </h1>
        <p>The page you asked for is not here.</p>
        <Link to="/" className="btn btn--champ">
          Back home
        </Link>
      </div>
    </section>
  )
}
