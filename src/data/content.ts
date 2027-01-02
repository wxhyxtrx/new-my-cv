// Every text, date, and link on the site lives here.

export type Month = `${number}-${string}` // "2023-02"

export type Entry = {
  id: string
  name: string
  short?: string // shown on the phone timeline when the full name does not fit
  kind: 'now' | 'past' | 'own'
  from: Month
  to?: Month // left out = Present
}

export type Picture = {
  file: string // in src/assets or src/assets/pending
  width: number
  height: number
  alt: string
  caption?: string
  dim?: true // tones down a bright picture
}

export type Job = {
  id: string
  role: string
  stack: string[]
  items: { title: string; text: string; picture?: Picture }[]
}

export type Project = {
  id: string
  short: string
  summary: string
  stack: string
  link: { label: string; url: string }
  points: { title: string; text: string }[]
  pictures: Picture[]
  layout: 'feature' | 'split' | 'strip'
}

export type Slide = { target: string; title: string; note: string; picture: Picture }

export const profile = {
  name: 'Wahyu Tricahyo Mulyo',
  shortName: 'Wahyu Tricahyo',
  initials: 'WT',
  role: 'Frontend Developer',
  tagline: 'I build web apps with React, Next.js, and TypeScript.',
  about:
    "Frontend developer with 3+ years of experience building responsive web apps in React, Next.js, and TypeScript. I've worked on SaaS platforms, payment gateways, POS systems, and data dashboards, together with UI/UX and backend teams.",
  currentJob: {
    company: 'A software house and IT consultancy in Indonesia that builds websites, apps, and digital infrastructure.',
    work: "I'm a contract frontend developer there, building dashboards and an API management portal for legal entity data.",
  },
  mainTools: 'React, Next.js, TypeScript, Redux, Tailwind CSS',
  degree: { year: '2022', text: 'Bachelor of Computer Science, Stikom PGRI Banyuwangi' },
  intro:
    "I'm based in Banyuwangi, Indonesia, and have worked in frontend since 2023. I turn UI/UX designs into responsive interfaces, connect them to APIs, and build reusable components.",
  cv: '/cv-wahyu-tricahyo-mulyo.pdf',
  email: 'wahyutricahyomulyo@gmail.com',
  whatsapp: { label: '+62 851 7991 1273', url: 'https://wa.me/6285179911273' },
  linkedin: 'https://www.linkedin.com/in/wahyutricahyomulyo/',
  github: 'https://github.com/wxhyxtrx',
}

// Jobs and projects on the timeline, oldest first. `id` is also the link target on the page.
export const entries: Entry[] = [
  { id: 'qoin', name: 'PT Qoin Digital Indonesia', short: 'PT Qoin', kind: 'past', from: '2023-02', to: '2025-10' },
  { id: 'pokedex', name: 'Pokédex', kind: 'own', from: '2024-09', to: '2024-10' },
  { id: 'hoppas', name: 'Hoppas Creative', kind: 'past', from: '2025-02', to: '2025-04' },
  { id: 'teman', name: 'TemanBicara', kind: 'own', from: '2025-07' },
  { id: 'arcadia', name: 'Arcadia Global Teknologi', short: 'Arcadia', kind: 'now', from: '2026-01' },
  { id: 'nihongo', name: 'Nihongo Yuk', kind: 'own', from: '2026-12' },
  { id: 'cinemax', name: 'Cinemax', kind: 'own', from: '2027-01' },
]

const dss: Picture = {
  file: 'arcadia-dss.webp',
  width: 1600,
  height: 1217,
  alt: 'Dark dashboard with five summary cards, a map of Indonesia shaded by province, and two bar charts',
}
const api: Picture = {
  file: 'arcadia-api.webp',
  width: 1600,
  height: 777,
  alt: 'Connection map with agencies on both sides linked to an API portal in the center',
  dim: true,
}
const qoinservice: Picture = {
  file: 'qoinservice-dashboard.webp',
  width: 1270,
  height: 722,
  alt: 'QoinService dashboard with a side menu, three API usage rings, and a table of the latest logs',
  caption: 'Product image from qoin.id',
  dim: true,
}
const qoinpayout: Picture = {
  file: 'qoinpayout-dashboard.webp',
  width: 1095,
  height: 706,
  alt: 'QoinPayout dashboard with a dark side menu, four transfer counters, and a line chart of three transfer types',
  caption: 'Product image from qoin.id',
  dim: true,
}
const pos: Picture = {
  file: 'hoppas-pos.webp',
  width: 1440,
  height: 900,
  alt: 'Cashier screen with two cakes in the cart, discount code fields, and an order summary',
}
const temanHome: Picture = {
  file: 'temanbicara-home.webp',
  width: 1600,
  height: 1000,
  alt: 'TemanBicara home page in light mode with a preview of a counseling chat',
}
const nihongoHome: Picture = {
  file: 'nihongo-home.webp',
  width: 1280,
  height: 800,
  alt: 'Nihongo Yuk home page in light mode with a study streak and lesson progress',
}
const cinemaxHome: Picture = {
  file: 'cinemax-home.webp',
  width: 1600,
  height: 1000,
  alt: 'Cinemax home page in black and gold with a featured film, its next showtime, and five more posters',
}
const pokedexHome: Picture = {
  file: 'pokedex-home.webp',
  width: 1600,
  height: 1000,
  alt: 'Pokédex home page with twelve Pokémon cards, a search field, and a bag button',
}

export const slides: Slide[] = [
  { target: 'arcadia', title: 'Decision support dashboard', note: 'Arcadia, sample data', picture: dss },
  { target: 'arcadia', title: 'API management portal', note: 'Arcadia, sample data', picture: api },
  { target: 'qoin', title: 'QoinService', note: 'Qoin, product image', picture: qoinservice },
  { target: 'qoin', title: 'QoinPayout', note: 'Qoin, product image', picture: qoinpayout },
  { target: 'hoppas', title: 'Point-of-sale system', note: 'Hoppas, sample data', picture: pos },
  { target: 'teman', title: 'TemanBicara', note: 'My project', picture: temanHome },
  { target: 'nihongo', title: 'Nihongo Yuk', note: 'My project', picture: nihongoHome },
  { target: 'cinemax', title: 'Cinemax', note: 'My project', picture: cinemaxHome },
  { target: 'pokedex', title: 'Pokédex', note: 'My project', picture: pokedexHome },
]

export const jobs: Job[] = [
  {
    id: 'arcadia',
    role: 'Frontend Developer, contract',
    stack: ['React', 'Material UI', 'Redux Saga'],
    items: [
      {
        title: 'Decision support dashboard',
        text: 'Shows revenue, company, cooperative, and notary data in charts, maps, and tables.',
        picture: dss,
      },
      {
        title: 'API management portal',
        text: 'Includes a map of which agencies connect to the API and how often they call it.',
        picture: api,
      },
      { title: 'Document module', text: 'Has an OnlyOffice editor and exports to PDF and Excel.' },
    ],
  },
  {
    id: 'qoin',
    role: 'Frontend Engineer',
    stack: ['React', 'Next.js'],
    items: [
      {
        title: 'SaaS web apps',
        text: "Built web apps for the company's SaaS products, including QoinService, where businesses use Qoin's APIs and track their usage.",
        picture: qoinservice,
      },
      {
        title: 'QoinPayout',
        text: 'Sends money to several bank accounts at once: right away, on a set date, or on repeat.',
        picture: qoinpayout,
      },
      { title: 'Component library', text: 'Reusable components for new projects.' },
    ],
  },
  {
    id: 'hoppas',
    role: 'Frontend Engineer, part-time',
    stack: ['Next.js', 'Tailwind CSS', 'Shadcn UI', 'Zustand'],
    items: [
      {
        title: 'Point-of-sale system',
        text: 'Designed and built for retail cashiers, with discount codes, receipt printing, and Excel export.',
        picture: pos,
      },
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'teman',
    short: 'Counseling platform',
    summary: 'A counseling platform with booking, chat, and payments.',
    stack: 'Next.js 15, TypeScript, Supabase, Tailwind CSS',
    link: { label: 'Visit temanbicara.site', url: 'https://temanbicara.site' },
    points: [
      {
        title: 'Separate portals for each role',
        text: 'Patients, psychologists, volunteer listeners, and admins each get their own.',
      },
      {
        title: 'A ledger behind every balance',
        text: 'Each balance change runs in one database transaction and is recorded in an append-only ledger.',
      },
      { title: 'Test payments only', text: 'Payments run in Midtrans sandbox for now.' },
    ],
    pictures: [
      temanHome,
      {
        file: 'temanbicara-psikolog.webp',
        width: 800,
        height: 500,
        alt: 'Psychologist portal with session counts, rating, and balance',
        caption: 'Psychologist portal, demo account',
      },
      {
        file: 'temanbicara-admin.webp',
        width: 800,
        height: 500,
        alt: 'Admin portal with registered users, license checks, and payout requests',
        caption: 'Admin portal',
      },
    ],
    layout: 'feature',
  },
  {
    id: 'nihongo',
    short: 'JLPT N4 study site',
    summary: 'A JLPT N4 study site for Indonesian speakers.',
    stack: 'Next.js 16, TypeScript, Supabase, Tailwind CSS',
    link: { label: 'Visit nihongoyuk.site', url: 'https://nihongoyuk.site' },
    points: [
      {
        title: 'Lessons unlock at 95%',
        text: 'Every word has a mastery score, and the next lesson opens when the current one reaches 95%.',
      },
    ],
    pictures: [
      nihongoHome,
      {
        file: 'nihongo-kanji.webp',
        width: 780,
        height: 1560,
        alt: 'Kanji page on a phone showing meaning and readings',
      },
      { file: 'nihongo-flashcard.webp', width: 780, height: 1560, alt: 'Flashcard page on a phone' },
    ],
    layout: 'split',
  },
  {
    id: 'cinemax',
    short: 'Cinema ticket booking',
    summary: 'A concept ticket booking app for a cinema in Banyuwangi.',
    stack: 'React 19, TypeScript, TanStack Router, Tailwind CSS',
    link: { label: 'Open Cinemax', url: 'https://cinemax-flax.vercel.app' },
    points: [
      {
        title: 'From film to e-ticket',
        text: 'Pick a film, a showtime, and up to six seats, then get a ticket with a barcode.',
      },
      {
        title: 'A seat map for keyboards too',
        text: 'Arrow keys move between seats, and taken seats are crossed out, not just recolored.',
      },
      {
        title: 'Concept only',
        text: 'Not affiliated with New Star Cineplex. Showtimes, seats, and payments are simulated. Film data comes from TMDB.',
      },
    ],
    pictures: [
      cinemaxHome,
      {
        file: 'cinemax-seats.webp',
        width: 800,
        height: 500,
        alt: 'Seat map with two seats picked and the order total beside it',
        caption: 'Seat map',
      },
      {
        file: 'cinemax-ticket.webp',
        width: 800,
        height: 500,
        alt: 'E-ticket with showtime, seats, and a barcode after a successful payment',
        caption: 'E-ticket, demo account',
      },
    ],
    layout: 'feature',
  },
  {
    id: 'pokedex',
    short: 'Pokémon browser',
    summary: 'A Pokémon browser built on the public PokéAPI.',
    stack: 'Next.js 14, TypeScript, Redux Toolkit, Tailwind CSS',
    link: { label: 'Open the Pokédex', url: 'https://pokemon-phi-nine.vercel.app' },
    points: [
      { title: 'Search and paging', text: 'Find a Pokémon by name, or page through the full list.' },
      { title: 'Stats as a radar chart', text: 'Each detail page charts the six base stats.' },
      { title: 'A bag for your picks', text: 'Add a Pokémon from its page and remove it from the bag later.' },
    ],
    pictures: [
      pokedexHome,
      {
        file: 'pokedex-detail.webp',
        width: 1600,
        height: 1000,
        alt: 'Pikachu detail page with its type, a radar chart of base stats, and abilities',
      },
    ],
    layout: 'strip',
  },
]

export const skills: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { title: 'Frameworks', items: ['React', 'Next.js', 'Redux', 'Redux Saga', 'Zustand'] },
  { title: 'Styling', items: ['Tailwind CSS', 'Material UI', 'Shadcn UI'] },
  { title: 'Tools', items: ['Git', 'REST APIs', 'Chart.js', 'ApexCharts', 'OnlyOffice'] },
]

export const education = [
  { school: 'Dumbways ID', text: 'Web development bootcamp in Go and React, 2022 - 2023' },
  { school: 'Stikom PGRI Banyuwangi', text: 'Bachelor of Computer Science, 2018 - 2022' },
]

// Page sections, in order. `id` matches the section's id on the page.
export const sections = [
  { id: 'main', label: 'Overview' },
  { id: 'work', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
