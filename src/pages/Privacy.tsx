import { useSeo } from '../lib/seo'
import { site } from '../data/site'

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy | Black Rabbit Lounge',
    description: 'How Black Rabbit Lounge collects, uses and stores the information you share when you book, order or browse this website.',
  })

  return (
    <>
      <header className="plain-head">
        <div className="wrap">
          <h1 className="display display--light">Privacy policy</h1>
          <p>Last updated: December 2026</p>
        </div>
      </header>
      <section className="section legal">
        <div className="wrap legal__inner">
          <p className="lede">
            This policy explains what information {site.name} holds when you use this website, book
            a table or send an order.
          </p>

          <h2>What we collect</h2>
          <p>
            When you send a reservation or an order, we receive the details you type: your name,
            phone number, date, time, guest count, occasion and any special requests. We also
            receive the items in your order.
          </p>
          <p>
            This website does not take payments. It stores your cart in your own browser, and a
            small preference that hides the cookie notice.
          </p>

          <h2>How we use it</h2>
          <p>
            We use your details only to confirm and manage your booking or order, and to contact
            you about it. We do not sell your information.
          </p>

          <h2>WhatsApp</h2>
          <p>
            Reservations and orders are sent through WhatsApp. The message is delivered by WhatsApp
            and is also subject to WhatsApp’s own privacy terms.
          </p>

          <h2>Maps and fonts</h2>
          <p>
            The location page loads a Google Map, which may set its own cookies. Fonts are loaded
            from Google Fonts. Both services receive your IP address when the page loads.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Booking and order messages stay in our WhatsApp history for as long as needed for
            service and records. Ask us to delete your details at any time.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to show, correct or delete the information we hold about you. Contact us
            on <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>.
          </p>

          <h2>Contact</h2>
          <p>
            {site.name}, {site.address}. Phone {site.phoneDisplay}.
          </p>

          <p className="legal__note">
            This is a starting template. Ask a Kenyan legal adviser to review it before launch.
          </p>
        </div>
      </section>
    </>
  )
}
