import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { useSeo } from '../lib/seo'
import { site, waLink } from '../data/site'

export default function About() {
  useSeo({
    title: 'About Black Rabbit Lounge | A Late-Night Room in Nakuru',
    description:
      'The story behind Black Rabbit Lounge: a plum-toned cocktail room at Basic Mall, Nakuru, built for long evenings, considered drinks and generous hospitality.',
    image: '/media/br-2.jpg',
  })

  return (
    <>
      <PageHero
        image="/media/br-2.jpg"
        title={
          <>
            Slow nights,
            <br />
            <em>well made.</em>
          </>
        }
        intro="Black Rabbit is a lounge, a bar and a late table — a room in Nakuru made for the hours you want to keep."
        meta="Basic Mall · Nakuru, Kenya"
      />

      <section className="section story">
        <div className="wrap story__grid">
          <Reveal className="story__aside">
            <p className="story__kicker-line">Our story</p>
            <p className="story__small">
              Opened at Basic Mall
              <br />
              Open daily, 8AM – 12AM
            </p>
          </Reveal>
          <Reveal delay={100} className="story__copy">
            <h2 className="display">
              We wanted a room that behaves like <em>evening</em> should.
            </h2>
            <div className="story__cols">
              <p className="lede">
                Black Rabbit began with a simple idea: Nakuru deserved a place that took drinks as
                seriously as it took company. Not a club, not a restaurant — a lounge where the
                pace is yours to set.
              </p>
              <p>
                We chose deep plum, low lighting and velvet because they soften a room. We kept the
                bar long and the list short so every pour gets attention. We trained the team to
                read a table: when to bring the next round, and when to leave you alone.
              </p>
              <p>
                The result is a space that works for a first date, a quiet debrief, a birthday that
                runs late, or a Friday that needs a soundtrack. Day or night, the door is open from
                eight in the morning until midnight.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <figure className="wide-shot">
        <div className="parallax-frame">
          <img
            src="/media/br-15.jpg"
            alt="The bar at Black Rabbit Lounge, with backlit bottles"
            data-parallax
          />
        </div>
        <figcaption>
          <span>The bar</span>
          <span>Backlit shelves · long counter · a short list</span>
        </figcaption>
      </figure>

      <section className="section section--cream room">
        <div className="wrap">
          <Reveal className="sec-head sec-head--split">
            <h2 className="display">
              The <em>room</em>
            </h2>
            <p>
              Two moods, one floor. A soft lounge for talking and a working bar for the people who
              like to watch a drink being made.
            </p>
          </Reveal>
          <div className="room__grid">
            <Reveal className="room__item room__item--a">
              <SmartImage src="/media/br-2.jpg" alt="Tables and blue chairs in the lounge" ratio="4 / 5" />
              <h3>Booths</h3>
              <p>Curved seating for four to six, set back from the bar and lit low.</p>
            </Reveal>
            <Reveal delay={100} className="room__item room__item--b">
              <SmartImage src="/media/br-12.jpg" alt="Two guests raising cocktails at the bar" ratio="1 / 1" />
              <h3>The bar</h3>
              <p>Six seats at the counter. Ask for the pour list, or let us choose.</p>
            </Reveal>
            <Reveal delay={180} className="room__item room__item--c">
              <SmartImage src="/media/br-15.jpg" alt="Bar shelves under a leafy ceiling" ratio="3 / 2" />
              <h3>The long table</h3>
              <p>For birthdays, launches and dinners that need one shared surface.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--dark experience">
        <div className="wrap experience__grid">
          <Reveal className="experience__media">
            <div className="video-card">
              <video src="/media/tour.mp4" poster="/media/tour-poster.jpg" controls muted playsInline preload="metadata"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </Reveal>
          <Reveal delay={120} className="experience__copy">
            <h2 className="display display--light">
              Hospitality first, <em>then</em> the theatre.
            </h2>
            <p className="lede">
              A good night is not a playlist and a pour list. It is a team that notices the table
              needs water, that the birthday is about to start, that the cab is waiting.
            </p>
            <div className="experience__points">
              <div>
                <h3>Service</h3>
                <p>
                  Table service from open to close. Reserved seating held for the evening, not
                  timed.
                </p>
              </div>
              <div>
                <h3>Entertainment</h3>
                <p>
                  A resident selector and guest DJs, live sets on selected nights, and a sound
                  level that still lets you talk.
                </p>
              </div>
              <div>
                <h3>Occasions</h3>
                <p>
                  Birthdays, date nights, private dinners and full-room bookings, planned with the
                  team in advance.
                </p>
              </div>
            </div>
            <div className="experience__actions">
              <Link to="/events" className="btn btn--champ">
                See events
              </Link>
              <Link to="/reservations" className="btn btn--ghost">
                Plan a private night
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section quote-band">
        <div className="wrap">
          <Reveal>
            <p className="pull">
              “The best rooms do not ask for attention. They hold it.”
            </p>
            <p className="pull__by">Black Rabbit · house note</p>
          </Reveal>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap cta__inner">
          <Reveal>
            <h2 className="display display--light cta__title">
              Come see the
              <br />
              <em>room</em> yourself.
            </h2>
          </Reveal>
          <Reveal delay={120} className="cta__actions">
            <Link to="/reservations" className="btn btn--champ">
              Reserve a table
            </Link>
            <a
              className="btn btn--ghost"
              href={waLink(`Hello ${site.short}, I would like to ask about the lounge.`)}
              target="_blank"
              rel="noreferrer"
            >
              Message us
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
