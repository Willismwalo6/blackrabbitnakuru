export type Review = {
  id: string
  quote: string
  name: string
  stars: number
}

export const reviews: Review[] = [
  { id: 'r1', quote: 'Absolutely amazing experience! Great atmosphere, excellent service and everything was on point. Definitely coming back!', name: 'Brian Otieno', stars: 5 },
  { id: 'r2', quote: 'Black Rabbit never disappoints. The environment is beautiful, the staff are welcoming and the experience is always worth it.', name: 'Sharon Achieng', stars: 5 },
  { id: 'r3', quote: 'One of the best places to unwind and enjoy quality time. I loved every moment!', name: 'Kevin Mwangi', stars: 5 },
  { id: 'r4', quote: 'Excellent customer service, lovely ambience and a memorable experience. Highly recommended!', name: 'Faith Wanjiku', stars: 5 },
  { id: 'r5', quote: 'From the moment I walked in, I felt welcomed. Black Rabbit is definitely a place worth visiting.', name: 'Daniel Ochieng', stars: 5 },
]
