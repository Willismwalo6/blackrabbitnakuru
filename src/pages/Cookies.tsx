import { useSeo } from '../lib/seo'
import { site } from '../data/site'

export default function Cookies() {
  useSeo({
    title: 'Cookie Policy | Black Rabbit Lounge',
    description: 'What the Black Rabbit Lounge website stores in your browser and how to remove it.',
  })

  return (
    <>
      <header className="plain-head">
        <div className="wrap">
          <h1 className="display display--light">Cookie policy</h1>
          <p>Last updated: December 2026</p>
        </div>
      </header>
      <section className="section legal">
        <div className="wrap legal__inner">
          <h2>What we store</h2>
          <p>
            This website uses your browser’s local storage to keep your cart and to remember that
            you have closed the cookie notice. We do not use advertising or analytics cookies.
          </p>

          <h2>Third parties</h2>
          <p>
            Google Maps and Google Fonts load from Google, which receives your IP address and may
            set its own cookies. WhatsApp links open WhatsApp, which has its own policies.
          </p>

          <h2>Your control</h2>
          <p>
            You can clear or block cookies and site data in your browser settings. Your cart may
            not be saved if you do.
          </p>

          <h2>Contact</h2>
          <p>
            {site.name}, {site.address}. Phone{' '}
            <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
