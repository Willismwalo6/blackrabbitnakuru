import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Lightbox from '../components/Lightbox'
import { useSeo } from '../lib/seo'
import { galleryItems, type GalleryItem } from '../data/gallery'

const groups = ['All', 'Interior', 'Cocktails', 'Video'] as const
type Group = (typeof groups)[number]

export default function Gallery() {
  useSeo({
    title: 'Gallery | Black Rabbit Lounge, Nakuru',
    description:
      'Step inside Black Rabbit Lounge: interior photography, cocktail close-ups, event nights and video from the room at Basic Mall, Nakuru.',
    image: '/media/br-15.jpg',
  })

  const [group, setGroup] = useState<Group>('All')
  const [open, setOpen] = useState<number | null>(null)

  const items = useMemo<GalleryItem[]>(
    () => (group === 'All' ? galleryItems : galleryItems.filter((g) => g.group === group)),
    [group],
  )

  return (
    <>
      <PageHero
        image="/media/br-15.jpg"
        title={
          <>
            The <em>room</em>,
            <br />
            after dark.
          </>
        }
        intro="Photography from the lounge, the bar and the nights that run long. Open a frame to see it full screen."
        meta="Photos and video from Black Rabbit"
      />

      <section className="section gallery-page">
        <div className="wrap">
          <div className="filters filters--gallery">
            <div className="filters__chips" role="group" aria-label="Filter gallery">
              {groups.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`chip ${group === g ? 'is-active' : ''}`}
                  aria-pressed={group === g}
                  onClick={() => {
                    setGroup(g)
                    setOpen(null)
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
            <p className="filters__count">
              {items.length} {items.length === 1 ? 'frame' : 'frames'}
            </p>
          </div>

          <div className="gallery-grid">
            {items.map((g, i) => (
              <Reveal
                key={g.id}
                delay={(i % 4) * 60}
                className={`tile tile--${g.size ?? 'normal'}`}
              >
                <button
                  type="button"
                  className="tile__btn"
                  onClick={() => setOpen(i)}
                  aria-label={`Open ${g.caption}`}
                >
                  <SmartImage src={g.type === 'video' ? g.poster! : g.src} alt={g.alt} />
                  <span className="tile__veil" aria-hidden="true" />
                  <span className="tile__cap">
                    {g.type === 'video' && <span className="tile__play">▶</span>}
                    {g.caption}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {open !== null && (
        <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </>
  )
}
