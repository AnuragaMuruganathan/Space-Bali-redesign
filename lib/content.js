export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'The spaces', href: '#spaces' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Teacher training', href: '#training' },
  { label: 'Gallery', href: '#gallery' },
];

export const spaces = [
  {
    name: 'Yoga & movement',
    slug: 'yoga',
    image: '/images/vinyasa-level.webp',
    alt: 'A Vinyasa class practicing together in The Space Bali studio',
    text: 'Daily classes for self-exploration, practice and community, from Vinyasa and Power Yoga to Yin, Ashtanga and sound healing.',
    details: ['Vinyasa & Slow Flow', 'Yin & sound healing', 'Workshops & community events'],
  },
  {
    name: 'Coworking',
    slug: 'coworking',
    image: '/images/dhp00889-scaled.webp',
    alt: 'People working at shared tables in The Space Bali coworking room',
    text: 'A quiet, comfortable place to focus, meet and create, with coworking and yoga passes available.',
    details: ['High-speed Wi-Fi & 4K monitors', 'Ergonomic desks & private call room', 'Reception, printing & scanning'],
    rates: [
      ['Drop in', 'One day 275K · After 4 PM 138K · Coworking & Yoga 350K · Sat/Sun 195K · Weekend pass 275K'],
      ['Access passes', '3 access 475K · 5 access 678K · 7 access 870K · 10 access 1.245K'],
      ['Hour passes', '15 hours 452K · 30 hours 791K · 50 hours 1.245K · 100 hours 2.486K'],
      ['Unlimited', '1 month 2.800K · 3 months 7.590K'],
    ],
  },
  {
    name: 'Cafe',
    slug: 'cafe',
    image: '/images/cafe.webp',
    alt: 'A fresh drink being prepared at The Space Bali cafe',
    text: 'Good coffee, fresh smoothies and nourishing breaks, woven naturally into your day at The Space.',
    details: ['Coffee & daily smoothies', 'Healthy snacks', 'Garden chill area'],
  },
  {
    name: 'Events & rental',
    slug: 'rental',
    image: '/images/img-0157.webp',
    alt: 'A small group gathered around a table at The Space Bali',
    text: 'A considered setting for workshops, collaborations and intimate gatherings in the heart of Bingin.',
    details: ['Yoga studio rental', 'Coworking office rental', 'Meeting room & community events'],
  },
];

export const curriculum = [
  ['Asana', 'Daily practice, variations and safe modifications.'],
  ['Alignment', 'Hands-on adjustments and clear verbal cues.'],
  ['Anatomy', 'Functional anatomy and injury prevention.'],
  ['Philosophy', 'Ancient texts, ethics and modern application.'],
  ['Pranayama', 'Breath awareness, techniques and teaching skills.'],
  ['Meditation', 'Mindfulness, mantra and sound meditation.'],
  ['Teaching practice', 'Sequencing, cueing and guided feedback.'],
  ['Professional practice', 'Communication, class planning and student care.'],
];

export const trainingDay = [
  ['06:30–07:30', 'Meditation & pranayama'],
  ['07:45–09:15', 'Asana practice'],
  ['09:15–10:00', 'Breakfast'],
  ['10:30–12:00', 'Theory class'],
  ['12:00–13:30', 'Lunch break'],
  ['13:30–15:00', 'Methodology & practice'],
  ['16:00–17:30', 'Evening practice'],
];

export const teachers = ['Bernardo Scudiere', 'Mariana', 'Luis', 'Silvia'];

export const trainingFaqs = [
  ['Where is the training?', 'The Space Bali, Jl. Pantai Bingin 3, Pecatu.'],
  ['How do I get there?', 'Fly into Ngurah Rai International Airport. Bingin is approximately 45–60 minutes away by taxi.'],
  ['Can I join without accommodation?', 'Yes. Choose the course-only option.'],
  ['Is coworking included?', 'Yes. All training options include coworking access.'],
  ['Is airport pickup available?', 'It can be arranged one week before training through the WhatsApp group; students cover the cost.'],
];

export const pricing = [
  {
    name: 'Course only',
    price: 'IDR 46,624,460',
    note: 'Approximately $2,380',
    features: ['Full course & manual', '200HR Yoga Alliance certificate', 'Detox juice & daily coffee', 'Daily yoga classes', 'Coworking access', 'Accommodation not included'],
  },
  {
    name: 'Shared room',
    price: 'Approx. $3,000',
    note: '21 nights, twin sharing · Contact for IDR rate',
    features: ['Full course & manual', '200HR Yoga Alliance certificate', '21 nights twin-share stay', 'Breakfast & lunch', 'Detox juice, coffee & smoothie', 'Daily yoga & coworking access'],
    featured: true,
  },
  {
    name: 'Single room',
    price: 'IDR 58,205,875',
    note: 'Approximately $3,250',
    features: ['Full course & manual', '200HR Yoga Alliance certificate', '21 nights private stay', 'Breakfast & lunch', 'Detox juice, coffee & smoothie', 'Daily yoga & coworking access'],
  },
];

export const gallery = [
  ['/images/img-0180-jpeg.webp', 'Teacher training students gathered in a circle'],
  ['/images/anasa.webp', 'A guided yoga practice in the light-filled studio'],
  ['/images/img-0179-jpeg.webp', 'Friends sharing a moment at The Space Bali'],
  ['/images/pranayama.webp', 'A student seated in meditation'],
  ['/images/img-0187.webp', 'Students listening during a teacher training session'],
  ['/images/alignment.webp', 'Students learning alignment with their teacher'],
];

export const reviews = [
  {
    quote: 'I’ve visited many yoga studios in Bali, but this one is by far my top recommendation.',
    name: 'Ji Lee',
  },
  {
    quote: 'A perfect space for both work and yoga. The coworking area is quiet and stylish, the yoga studio offers lots of great classes.',
    name: 'Tatiana Chesniak',
  },
  {
    quote: 'The teacher explained every element with lots of details and we practiced with proper spotting. The space looks cozy.',
    name: 'Anna Trubaieva',
  },
];
