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
export const mapsPlaceUrl = `https://www.google.com/maps/place/Black+Rabbit/@${site.lat},${site.lng},17z/data=!4m6!3m5!1s0x18299339f38eda01:0xc84a65ae248b0e42!8m2!3d${site.lat}!4d${site.lng}`
export const mapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d${site.lng}!3d${site.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18299339f38eda01%3A0xc84a65ae248b0e42!2sBlack%20Rabbit!5e0!3m2!1sen!2ske!4v1!5m2!1sen!2ske`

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
