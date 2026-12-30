export type EventItem = {
  id: string
  title: string
  date: string
  iso: string
  day: string
  time: string
  kind: string
  description: string
  image: string
  note: string
}

/** Sample programme. Confirm real dates, line-ups and images before launch. */
const allEvents: EventItem[] = [
  {
    id: 'velvet-sessions',
    title: 'Velvet Sessions',
    date: 'Friday, 18 December 2026',
    iso: '2026-12-18',
    day: '18',
    time: '8:00 PM – late',
    kind: 'DJ night',
    description:
      'A rotating guest DJ, low light and the long pour list. The room is set for a slow start and a late finish.',
    image: '/media/br-25.jpg',
    note: 'Reserved tables from 8:00 PM.',
  },
  {
    id: 'rabbit-hole',
    title: 'Rabbit Hole Fridays',
    date: 'Friday, 25 December 2026',
    iso: '2026-12-25',
    day: '25',
    time: '9:00 PM – late',
    kind: 'Weekly',
    description:
      'Our weekly house night. Signature cocktails by the pair, a resident selector and a door that stays open past midnight.',
    image: '/media/br-12.jpg',
    note: 'Walk-ins welcome. Tables recommended.',
  },
  {
    id: 'midnight-table',
    title: 'The Midnight Table',
    date: 'Thursday, 31 December 2026',
    iso: '2026-12-31',
    day: '31',
    time: '8:00 PM – 1:00 AM',
    kind: 'New Year',
    description:
      'One long table, a set cocktail flight and a countdown in the courtyard. A limited number of seats.',
    image: '/media/br-12.jpg',
    note: 'Advance booking required.',
  },
  {
    id: 'plum-hour',
    title: 'Plum Hour',
    date: 'Friday, 8 January 2027',
    iso: '2027-01-08',
    day: '08',
    time: '6:00 PM – 9:00 PM',
    kind: 'Tasting',
    description:
      'A guided tasting through four pours, hosted at the bar with the team. Small group, seated.',
    image: '/media/br-22.jpg',
    note: 'Twelve seats per sitting.',
  },
  {
    id: 'ivory-nights',
    title: 'Ivory Nights',
    date: 'Saturday, 23 January 2027',
    iso: '2027-01-23',
    day: '23',
    time: '9:00 PM – late',
    kind: 'Live set',
    description:
      'Live percussion and a vocal set, then the selector takes the room to close. Dress in cream and gold.',
    image: '/media/br-2.jpg',
    note: 'Dress code in effect.',
  },
]

/** Past events drop off automatically. */
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Nairobi' })
export const events = allEvents.filter((e) => e.iso >= today)
