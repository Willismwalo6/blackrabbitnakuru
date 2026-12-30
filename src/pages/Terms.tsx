import { useSeo } from '../lib/seo'
import { site } from '../data/site'

export default function Terms() {
  useSeo({
    title: 'Terms & Conditions | Black Rabbit Lounge',
    description: 'The terms that apply to reservations, online orders, events and use of the Black Rabbit Lounge website.',
  })

  return (
    <>
      <header className="plain-head">
        <div className="wrap">
          <h1 className="display display--light">Terms &amp; conditions</h1>
          <p>Last updated: December 2026</p>
        </div>
      </header>
      <section className="section legal">
        <div className="wrap legal__inner">
          <p className="lede">
            These terms apply when you use this website, reserve a table or send an order to{' '}
            {site.name}.
          </p>

          <h2>Reservations</h2>
          <p>
            A reservation request is not a confirmed booking until our team replies on WhatsApp or
            by phone. Tables are held for 20 minutes past the booked time, after which they may be
            released.
          </p>

          <h2>Menu and prices</h2>
          <p>
            Menu items, descriptions and prices shown on this website are samples until replaced
            with the lounge’s confirmed menu. Prices are in Kenyan shillings and may change. Items
            are subject to availability on the night.
          </p>

          <h2>Online orders</h2>
          <p>
            Orders are placed through WhatsApp and confirmed by our team. Payment is made at the
            bar unless agreed otherwise. We may decline an order if an item is unavailable.
          </p>

          <h2>Events</h2>
          <p>
            Event dates, line-ups and cover charges may change. Tickets or table reservations for
            events are confirmed by the team in writing.
          </p>

          <h2>House rules</h2>
          <p>
            Guests must be 18 or older to buy or consume alcohol. Identification may be requested.
            We reserve the right to refuse entry or service, and to ask a guest to leave for
            behaviour that affects other guests or our team.
          </p>

          <h2>Liability</h2>
          <p>
            Personal belongings are your responsibility. Please tell the team about allergies
            before you order.
          </p>

          <h2>Website</h2>
          <p>
            This site is provided as it is, and its content may change without notice.
          </p>

          <h2>Contact</h2>
          <p>
            {site.name}, {site.address}. Phone{' '}
            <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>.
          </p>

          <p className="legal__note">
            This is a starting template. Ask a Kenyan legal adviser to review it before launch.
          </p>
        </div>
      </section>
    </>
  )
}
