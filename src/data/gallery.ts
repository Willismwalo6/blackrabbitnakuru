export type GalleryItem = {
  id: string
  type: 'image' | 'video'
  src: string
  poster?: string
  alt: string
  caption: string
  group: 'Interior' | 'Cocktails' | 'Events' | 'Video'
  size?: 'wide' | 'tall' | 'large' | 'normal'
}

export const galleryItems: GalleryItem[] = [
  { id: 'g2', type: 'image', src: '/media/br-2.jpg', alt: 'The lounge at Black Rabbit Lounge', caption: 'The lounge', group: 'Interior', size: 'large' },
  { id: 'g3', type: 'image', src: '/media/br-3.jpg', alt: 'Blossom over the bar at Black Rabbit Lounge', caption: 'Blossom over the bar', group: 'Interior', size: 'tall' },
  { id: 'g12', type: 'image', src: '/media/br-12.jpg', alt: 'Cheers at the bar at Black Rabbit Lounge', caption: 'Cheers at the bar', group: 'Cocktails', size: 'wide' },
  { id: 'g15', type: 'image', src: '/media/br-15.jpg', alt: 'The bar wall at Black Rabbit Lounge', caption: 'The bar wall', group: 'Interior' },
  { id: 'g21', type: 'image', src: '/media/br-21.jpg', alt: 'Fruit cup at Black Rabbit Lounge', caption: 'Fruit cup', group: 'Cocktails' },
  { id: 'tour', type: 'video', src: '/media/tour.mp4', poster: '/media/tour-poster.jpg', alt: 'Walk through the lounge', caption: 'Walk through · video', group: 'Video', size: 'tall' },
  { id: 'g26', type: 'image', src: '/media/br-26.jpg', alt: 'Sundae at Black Rabbit Lounge', caption: 'Sundae', group: 'Cocktails', size: 'tall' },
  { id: 'g17', type: 'image', src: '/media/br-17.jpg', alt: 'The pink tree at Black Rabbit Lounge', caption: 'The pink tree', group: 'Interior', size: 'tall' },
  { id: 'g14', type: 'image', src: '/media/br-14.jpg', alt: 'The sign at Black Rabbit Lounge', caption: 'The sign', group: 'Interior' },
  { id: 'g16', type: 'image', src: '/media/br-16.jpg', alt: 'Lounge seating at Black Rabbit Lounge', caption: 'Lounge seating', group: 'Interior', size: 'wide' },
  { id: 'g25', type: 'image', src: '/media/br-25.jpg', alt: 'Neon arch at Black Rabbit Lounge', caption: 'Neon arch', group: 'Interior', size: 'tall' },
  { id: 'g1', type: 'image', src: '/media/br-1.jpg', alt: 'Under the green ceiling at Black Rabbit Lounge', caption: 'Under the green ceiling', group: 'Interior' },
  { id: 'g22', type: 'image', src: '/media/br-22.jpg', alt: 'Back bar at Black Rabbit Lounge', caption: 'Back bar', group: 'Interior' },
  { id: 'g23', type: 'image', src: '/media/br-23.jpg', alt: 'Sweet finish at Black Rabbit Lounge', caption: 'Sweet finish', group: 'Cocktails' },
  { id: 'g13', type: 'image', src: '/media/br-13.jpg', alt: 'The book wall at Black Rabbit Lounge', caption: 'The book wall', group: 'Interior' },
  { id: 'g18', type: 'image', src: '/media/br-18.jpg', alt: 'Garden niche at Black Rabbit Lounge', caption: 'Garden niche', group: 'Interior' },
  { id: 'g19', type: 'image', src: '/media/br-19.jpg', alt: 'Lit stairway at Black Rabbit Lounge', caption: 'Lit stairway', group: 'Interior' },
  { id: 'g20', type: 'image', src: '/media/br-20.jpg', alt: 'Window display at Black Rabbit Lounge', caption: 'Window display', group: 'Interior' },
  { id: 'g24', type: 'image', src: '/media/br-24.jpg', alt: 'The walkway at Black Rabbit Lounge', caption: 'The walkway', group: 'Interior' },
]
