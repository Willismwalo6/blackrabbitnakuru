import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import MenuCard from '../components/MenuCard'
import Testimonials from '../components/Testimonials'
import MapPanel from '../components/MapPanel'
import { useSeo } from '../lib/seo'
import { menuItems } from '../data/menu'
import { events } from '../data/events'
import { site, waLink } from '../data/site'
import { galleryItems } from '../data/gallery'

const slides = [15, 2, 16, 12].map((n) => `/media/br-${n}.jpg`)

export default function Home() {
  useSeo({
    title: 'Black Rabbit Lounge | Cocktails, Late Nights & Private Events in Nakuru',
    description:
      'A late-night cocktail lounge at Basic Mall, Nakuru. Signature pours, DJ nights, private tables and warm hospitality. Open daily, 8AM to midnight.',
    image: '/media/br-17.jpg',
  })

  const [slide, setSlide] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setSlide((n) => (n + 1) % slides.length), 5000)
    return () => window.clearInterval(t)
  }, [])
  const signature = menuItems.filter((m) => m.category === 'Cocktails').slice(0, 3)
  const upcoming = events.slice(0, 3)
  const shots = galleryItems.filter((g) => g.type === 'image').slice(0, 4)

  return (
    <>
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          {slides.map((src, i) => (
            <img key={src} src={src} alt="" className={`hero__slide ${i === slide ? 'is-active' : ''}`} />
          ))}
        </div>
        <div className="hero__scrim" aria-hidden="true" />

        <div className="hero__inner">
          <h1 className="hero__title">
            <span className="hero__line">
              <span>Black</span>
            </span>
            <span className="hero__line hero__line--two">
              <span>Rabbit</span>
            </span>
          </h1>
          <p className="hero__tagline">
            A place for coffee, cocktails, ice cream, books, games and music in Nakuru.
          </p>
          <div className="hero__actions">
            <Link to="/drinks" className="btn btn--champ">
              See the drinks
            </Link>
            <Link to="/order" className="btn btn--ghost">
              Order now
            </Link>
            <Link to="/reservations" className="hero__reserve">
              Reserve a table <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="hero__foot">
          <p>Basic Mall · Nakuru</p>
          <p className="hero__hours">Open daily · 8AM – 12AM</p>
          <p className="hero__scroll">
            <span aria-hidden="true" /> Scroll
          </p>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <div className="marquee__set" key={k}>
              <span>Coffee</span>
              <i />
              <span>Cocktails</span>
              <i />
              <span>Ice cream</span>
              <i />
              <span>Books</span>
              <i />
              <span>Games</span>
              <i />
              <span>Music</span>
              <i />
            </div>
          ))}
        </div>
      </div>

      <section className="intro section">
        <div className="wrap intro__grid">
          <Reveal className="intro__lead">
            <h2 className="display">
              A room for the <em>slower</em> part of the night.
            </h2>
          </Reveal>
          <Reveal delay={120} className="intro__body">
            <p className="lede">
              Black Rabbit is an evening lounge at Basic Mall. Deep plum booths, a long bar and a
              short list of drinks made properly.
            </p>
            <p>
              We open at eight in the morning for coffee and close at midnight with the last pour.
              In between, the room changes pace — quiet conversation and coffee early, a
              fuller bar and a selector after dark.
            </p>
            <Link to="/about" className="link-arrow">
              Our story <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark sig">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="display display--light">
              The signature <em>pour</em>
            </h2>
            <p>
              Three favourites that set the tone. Ask the bar for the full list, or build your
              order online.
            </p>
            <Link to="/drinks" className="link-arrow link-arrow--light">
              All drinks <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>

          <div className="sig__grid">
            {signature.map((item, i) => (
              <Reveal key={item.id} delay={i * 110} className={`sig__cell sig__cell--${i + 1}`}>
                <MenuCard item={item} tall />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-peek">
        <div className="wrap about-peek__grid">
          <Reveal className="about-peek__media">
            <div className="arch">
              <SmartImage src="/media/br-2.jpg" alt="Seating area in the lounge" ratio="4 / 5" />
            </div>
            <p className="about-peek__cap">The booth · Basic Mall</p>
          </Reveal>
          <Reveal delay={140} className="about-peek__copy">
            <h2 className="display">
              Low light, warm <em>company</em>.
            </h2>
            <p className="lede">
              We built Black Rabbit for the hour after work and the one after that. Velvet, brass,
              a little music, and a team that knows when to step in.
            </p>
            <p>
              Tables are held for the evening, not rushed. The bar works through spirits, wine and a house list that changes with the
              season.
            </p>
            <ul className="facts">
              <li>
                <span>Open</span>8AM – 12AM daily
              </li>
              <li>
                <span>Where</span>Basic Mall, Nakuru
              </li>
              <li>
                <span>Good for</span>Dates, groups, quiet hours
              </li>
            </ul>
            <Link to="/about" className="btn btn--champ">
              More about us
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--plum events-peek">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="display display--light">
              What’s <em>on</em>
            </h2>
            <p>DJ nights, tasting tables and the occasions that need a room of their own.</p>
            <Link to="/events" className="link-arrow link-arrow--light">
              Full programme <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>

          <ul className="event-rows">
            {upcoming.map((ev, i) => (
              <Reveal as="li" key={ev.id} delay={i * 80} className="event-row">
                <Link to="/events" className="event-row__link">
                  <span className="event-row__date">
                    <b>{ev.day}</b>
                    <span>{ev.date.split(' ')[2]}</span>
                  </span>
                  <span className="event-row__main">
                    <span className="event-row__kind">{ev.kind}</span>
                    <span className="event-row__title">{ev.title}</span>
                    <span className="event-row__meta">
                      {ev.time} · {ev.note}
                    </span>
                  </span>
                  <span className="event-row__thumb">
                    <SmartImage src={ev.image} alt="" ratio="3 / 2" />
                  </span>
                  <span className="event-row__go" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section gallery-peek">
        <div className="wrap">
          <Reveal className="sec-head sec-head--tight">
            <h2 className="display">
              Inside the <em>lounge</em>
            </h2>
            <Link to="/gallery" className="link-arrow">
              Full gallery <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
          <div className="peek-grid">
            {shots.map((g, i) => (
              <Reveal key={g.id} delay={i * 90} className={`peek-grid__cell peek-grid__cell--${i + 1}`}>
                <Link to="/gallery" aria-label={`View gallery: ${g.caption}`}>
                  <SmartImage src={g.src} alt={g.alt} ratio={i === 0 ? '4 / 5' : '1 / 1'} />
                  <span className="peek-grid__cap">{g.caption}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream reviews">
        <div className="wrap">
          <Reveal>
            <h2 className="display display--center">
              Guests, in their <em>own words</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Testimonials />
          </Reveal>
        </div>
      </section>

      <section className="section section--dark find">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 className="display display--light">
              Find the <em>rabbit</em>
            </h2>
            <p>Ground floor of Basic Mall, a short walk from the main parking.</p>
          </Reveal>
          <Reveal delay={100}>
            <MapPanel />
          </Reveal>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap cta__inner">
          <Reveal>
            <h2 className="display display--light cta__title">
              Take the table.
              <br />
              We’ll pour the rest.
            </h2>
          </Reveal>
          <Reveal delay={120} className="cta__actions">
            <Link to="/reservations" className="btn btn--champ">
              Reserve a table
            </Link>
            <a
              className="btn btn--ghost"
              href={waLink(`Hello ${site.short}, I would like to reserve a table.`)}
              target="_blank"
              rel="noreferrer"
            >
              Reserve on WhatsApp
            </a>
            <p>
              Or call <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
