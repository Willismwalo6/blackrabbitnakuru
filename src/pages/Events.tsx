import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { useSeo } from '../lib/seo'
import { events } from '../data/events'
import { site, waLink } from '../data/site'

const programmes = [
  {
    title: 'DJ nights',
    copy: 'A resident selector on Fridays and guest DJs through the month. Warm-up from eight, full room after ten.',
  },
  {
    title: 'Themed parties',
    copy: 'Dress-led nights with a limited cocktail list built around the theme. Announced on Instagram first.',
  },
  {
    title: 'Live entertainment',
    copy: 'Percussion, vocal sets and small live bands, staged low and close to the room.',
  },
  {
    title: 'Special occasions',
    copy: 'Birthdays, engagements, send-offs and quiet celebrations, planned with the team in advance.',
  },
]

export default function Events() {
  useSeo({
    title: 'Events & Entertainment | Black Rabbit Lounge, Nakuru',
    description:
      'DJ nights, themed parties, live sets and private celebrations at Black Rabbit Lounge in Nakuru. See the upcoming programme and reserve your table.',
    image: '/media/br-25.jpg',
  })

  const [featured, ...rest] = events

  return (
    <>
      <PageHero
        image="/media/br-25.jpg"
        title={
          <>
            Nights with
            <br />
            <em>a soundtrack.</em>
          </>
        }
        intro="A rotating programme of DJ sets, tastings and live music. The room is set; the rest is timing."
        meta="Sample programme · confirm dates with the team"
      />

      <section className="section events-featured">
        <div className="wrap">
          <Reveal className="feature-event">
            <div className="feature-event__media">
              <SmartImage src={featured.image} alt={`${featured.title} event`} ratio="16 / 9" />
              <span className="feature-event__tag">Next up</span>
            </div>
            <div className="feature-event__body">
              <p className="feature-event__date">{featured.date}</p>
              <h2 className="display display--light">{featured.title}</h2>
              <p className="lede">{featured.description}</p>
              <ul className="feature-event__meta">
                <li>{featured.time}</li>
                <li>{featured.kind}</li>
                <li>{featured.note}</li>
              </ul>
              <div className="feature-event__actions">
                <Link to={`/reservations?event=${featured.id}`} className="btn btn--champ">
                  Reserve for this night
                </Link>
                <a
                  className="btn btn--ghost"
                  href={waLink(
                    `Hello ${site.short}, I would like to ask about ${featured.title} on ${featured.date}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask a question
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream events-list-wrap">
        <div className="wrap">
          <Reveal className="sec-head sec-head--split">
            <h2 className="display">Coming up</h2>
            <p>Tables for event nights go quickly. Book early, or message the team for a group.</p>
          </Reveal>

          <ul className="events-list">
            {rest.map((ev, i) => (
              <Reveal as="li" key={ev.id} delay={i * 70} className="event-card">
                <div className="event-card__media">
                  <SmartImage src={ev.image} alt={`${ev.title} event poster`} ratio="4 / 3" />
                  <span className="event-card__day">
                    <b>{ev.day}</b>
                    <span>{ev.date.split(' ')[2].slice(0, 3)}</span>
                  </span>
                </div>
                <div className="event-card__body">
                  <p className="event-card__kind">
                    {ev.kind} · {ev.time}
                  </p>
                  <h3 className="event-card__title">{ev.title}</h3>
                  <p className="event-card__date">{ev.date}</p>
                  <p>{ev.description}</p>
                  <p className="event-card__note">{ev.note}</p>
                  <Link to={`/reservations?event=${ev.id}`} className="link-arrow">
                    Reserve a table <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--dark programmes">
        <div className="wrap">
          <Reveal className="sec-head sec-head--split">
            <h2 className="display display--light">
              What we <em>host</em>
            </h2>
            <p>Four kinds of night, one room. Tell us which one you are planning.</p>
          </Reveal>
          <div className="prog-grid">
            {programmes.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className="prog">
                <h3>{p.title}</h3>
                <p>{p.copy}</p>
                <Link to="/reservations" className="link-arrow link-arrow--light">
                  Enquire <span aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section private-band">
        <div className="wrap private-band__inner">
          <div>
            <h2 className="display">
              Take the whole <em>room</em>.
            </h2>
            <p>
              Private dinners, launches, birthdays and after-parties. We plan the layout, the list
              and the music with you, then hold the date.
            </p>
          </div>
          <div className="private-band__actions">
            <Link to="/reservations#private" className="btn btn--champ">
              Plan a private event
            </Link>
            <a
              className="btn btn--ghost"
              href={waLink(`Hello ${site.short}, I would like to plan a private event.`)}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp the team
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
