import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import MenuCard from '../components/MenuCard'
import { useSeo } from '../lib/seo'
import { categoryIntro, drinkCategories, menuItems } from '../data/menu'
import { site } from '../data/site'

export default function Drinks() {
  useSeo({
    title: 'Cocktails & Drinks | Black Rabbit Lounge, Nakuru',
    description:
      'Signature cocktails, classics, mocktails, premium spirits, wines and beers at Black Rabbit Lounge, Nakuru. Browse the list and order on WhatsApp.',
    image: '/media/br-12.jpg',
  })

  const signature = menuItems.find((m) => m.id === 'ck-01')!

  return (
    <>
      <PageHero
        image="/media/br-15.jpg"
        tall
        title={
          <>
            The <em>list</em>
          </>
        }
        intro="Cocktails built with balance, a wall of chosen bottles and a few non-alcoholic pours that hold their own."
        meta="All drinks poured at the bar · prices in KSh"
      />

      <section className="section feature-drink">
        <div className="wrap feature-drink__grid">
          <Reveal className="feature-drink__media">
            <span className="feature-drink__ticket">House signature</span>
            <div className="feature-drink__frame">
              <img src={signature.image} alt={signature.name} />
            </div>
          </Reveal>
          <Reveal delay={120} className="feature-drink__copy">
            <h2 className="display display--light">
              Watermelon,
              <br />
              <em>basil and ice.</em>
            </h2>
            <p className="lede">{signature.description}</p>
            <dl className="feature-drink__spec">
              <div>
                <dt>Price</dt>
                <dd>KSh {signature.price.toLocaleString('en-KE')}</dd>
              </div>
            </dl>
            <Link className="btn btn--champ" to="/order">
              Add to order
            </Link>
          </Reveal>
        </div>
      </section>

      <nav className="drink-nav" aria-label="Drink categories">
        <div className="wrap drink-nav__inner">
          {drinkCategories.map((c) => (
            <a key={c} href={`#${c.toLowerCase()}`}>
              {c}
            </a>
          ))}
        </div>
      </nav>

      {drinkCategories.map((cat, idx) => {
        const items = menuItems.filter((m) => m.category === cat)
        return (
          <section
            key={cat}
            id={cat.toLowerCase()}
            className={`section drink-section ${idx % 2 === 0 ? 'drink-section--cream' : 'drink-section--dark'}`}
          >
            <div className="wrap">
              <Reveal className="sec-head sec-head--split">
                <h2 className={`display ${idx % 2 === 0 ? '' : 'display--light'}`}>
                  {cat}
                </h2>
                <p>{categoryIntro[cat]}</p>
              </Reveal>
              <div className="dgrip">
                {items.map((item, i) => (
                  <Reveal key={item.id} delay={(i % 3) * 70}>
                    <MenuCard item={item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="section order-note">
        <div className="wrap order-note__inner">
          <h2 className="display">
            Order at the table, or <em>before</em> you arrive.
          </h2>
          <p>
            The full list is available at the bar. For collection or table delivery, send your
            order on WhatsApp — {site.phoneDisplay}.
          </p>
          <Link className="btn btn--champ" to="/order">
            Order online
          </Link>
        </div>
      </section>
    </>
  )
}
