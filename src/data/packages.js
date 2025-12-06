const baseImages = [
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1526779259212-756e94b2e4bb?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1468773563294-43d0f0b5c2ed?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=2069&auto=format&fit=crop',
]

const titles = [
  'Bali Escape', 'Paris Getaway', 'Tokyo Adventure', 'New York Highlights', 'Sydney Discovery',
  'Rome Classics', 'Swiss Alps Trek', 'Iceland Northern Lights', 'Dubai Luxury', 'Bangkok Street Food',
  'Kenya Safari', 'Peru Machu Picchu', 'Greece Island Hopping', 'Turkey Cappadocia', 'Morocco Sahara',
  'Maldives Retreat', 'Hawaii Beach Bliss', 'Norway Fjords', 'Spain Andalusia', 'Portugal Lisbon & Porto',
  'Netherlands Tulip Tour', 'Germany Bavaria', 'Austria Vienna Waltz', 'Prague Fairytale', 'Croatia Dalmatian Coast',
  'Thailand Phuket', 'Vietnam Hanoi & Halong', 'Cambodia Angkor', 'China Great Wall', 'South Korea Seoul',
  'India Golden Triangle', 'Nepal Everest View', 'Bhutan Happiness Trails', 'Sri Lanka Heritage', 'Singapore City Lights',
  'Malaysia Borneo', 'Philippines Palawan', 'Indonesia Komodo', 'Australia Great Barrier Reef', 'New Zealand Queenstown',
  'Fiji Paradise', 'Tahiti Overwater', 'Egypt Nile Cruise', 'Jordan Petra', 'Israel Holy Land',
  'Tanzania Zanzibar', 'South Africa Cape Town', 'Argentina Patagonia', 'Chile Atacama', 'Brazil Rio Carnival'
]

const packages = Array.from({ length: 50 }).map((_, i) => {
  const id = i + 1
  const title = titles[i % titles.length]
  const image = baseImages[i % baseImages.length]
  const price = `$${(399 + (i % 10) * 50).toFixed(0)}`
  const description = `Experience the best of ${title} with curated activities and comfortable stays.`
  const details = `This comprehensive ${title} package includes guided tours, handpicked accommodations, and flexible schedules. Enjoy local cuisine, iconic sights, and immersive cultural experiences tailored for travelers of all kinds.`
  const location = title

  return { id, title, image, price, description, details, location }
})

export default packages
