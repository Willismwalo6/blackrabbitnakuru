export const site = {
  name: 'Black Rabbit Lounge',
  short: 'Black Rabbit',
  tagline: 'Coffee, cocktails, ice cream, books, games & music',
  city: 'Nakuru, Kenya',
  address: 'Basic Mall, Nakuru, Kenya',
  phoneDisplay: '0118 234 020',
  phoneIntl: '254118234020',
  hours: 'Daily · 8:00 AM – 12:00 AM',
  hoursShort: '8AM – 12AM',
  instagram: 'https://www.instagram.com/blackrabbit.ke/',
  tiktok: 'https://www.tiktok.com/',
  mapsQuery: 'Black+Rabbit,+Basic+Mall,+Nakuru,+Kenya',
  lat: -0.2832673,
  lng: 36.0863443,
}

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.lat},${site.lng}`
export const mapsPlaceUrl = `https://www.google.com/maps/place/Black+Rabbit/@${site.lat},${site.lng},17z`
export const mapsEmbedUrl = `https://www.google.com/maps?q=${site.lat},${site.lng}&z=17&output=embed&hl=en`

export const waLink = (message: string) =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(message)}`

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/drinks', label: 'Drinks' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/order', label: 'Order' },
]
