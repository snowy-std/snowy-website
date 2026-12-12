// ───────────────────────────────────────────────────────────────
// All editable site copy & links live here.
// Items marked EDIT are placeholders — swap in your real details.
// ───────────────────────────────────────────────────────────────

export const links = {
  x: 'https://x.com/BuildwithSnowy',
  behance: 'https://www.behance.net/snowydigitals',
  instagram: 'https://www.instagram.com/snowyopen',
  linktree: 'https://linktr.ee/SnowyOpen',
  email: 'hello@snowy.studio', // EDIT: your inbox
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

export const manifesto =
  'Snowy is a design studio for founders who would rather be *remembered* than recognised. We build identities, websites, interfaces and motion as *one system* — so every frame, pixel and word feels like it came from the same mind.'

// EDIT: replace with your real numbers
export const stats = [
  { value: 80, suffix: '+', label: 'Projects shipped' },
  { value: 5, suffix: 'yrs', label: 'Of obsessive craft' },
  { value: 4, suffix: '', label: 'Disciplines, one studio' },
  { value: 98, suffix: '%', label: 'Clients who come back' },
]

export const services = [
  {
    title: 'Branding',
    desc: 'Strategy, naming, logo systems and guidelines that make a company feel inevitable.',
    tags: ['Identity', 'Strategy', 'Guidelines'],
    hue: ['#ff6a1f', '#ffd2a8'],
  },
  {
    title: 'Websites',
    desc: 'Marketing sites and launch pages, designed and built to convert — and to be shared.',
    tags: ['Design', 'Development', 'CMS'],
    hue: ['#9fd8ff', '#3d6bff'],
  },
  {
    title: 'UI/UX',
    desc: 'Product interfaces and design systems that feel fast before a single line of code ships.',
    tags: ['Product', 'Systems', 'Prototyping'],
    hue: ['#c8b6ff', '#5b3dff'],
  },
  {
    title: 'Motion',
    desc: 'Logo animations, launch films, stream overlays and the micro-motion that brings brands to life.',
    tags: ['Launch films', 'Overlays', '3D'],
    hue: ['#ff3d6e', '#ffb36a'],
  },
]

// Selected branding work — from behance.net/snowydigitals
export const work = [
  {
    name: 'NeoRonin Interactive',
    logo: '/work/logo-neoronin.webp',
    logoRatio: '329 / 292',
    pitch: 'Challenging games, a samurai\'s discipline. An identity cut sharp in black and red.',
    theme: 'neo',
    swatches: ['#0b0b0c', '#e5242b', '#c9c9c9', '#ffffff'],
    gallery: ['/work/neoronin-2.webp', '/work/neoronin-3.webp'],
    kind: 'Gaming studio identity',
    year: '2026',
    tags: ['Logo system', 'Environmental', 'Merch'],
    image: '/work/neoronin.webp',
    position: '50% 55%',
    href: 'https://www.behance.net/gallery/254990055/NeoRonin-Interactive-Gaming-Studio-Brand-Identity',
  },
  {
    name: 'FRUX',
    logo: '/work/logo-frux.webp',
    logoRatio: '591 / 197',
    pitch: 'Real fruit, zero chill. Monster characters and loud cans built for the skate park.',
    theme: 'frux',
    swatches: ['#ff5722', '#ffd23f', '#e83a3a', '#8a4bd6'],
    gallery: ['/work/frux-2.webp', '/work/frux-3.webp'],
    kind: 'Energy drink packaging & identity',
    year: '2026',
    tags: ['Packaging', 'Characters', 'Identity'],
    image: '/work/frux.webp',
    position: '50% 40%',
    href: 'https://www.behance.net/gallery/255028939/FRUX-Energy-Drink-Packaging-Design-Brand-Identity',
  },
  {
    name: 'OH CRUMBS!',
    logo: '/work/logo-crumbs.webp',
    logoRatio: '1355 / 565',
    logoTint: '#f6efe3',
    pitch: 'Cookies, coffee and sweet cravings. A bakery brand that is too yum to ignore.',
    theme: 'crumbs',
    swatches: ['#1d0a8c', '#ff6b3d', '#b9d65a', '#f6efe3'],
    gallery: ['/work/crumbs-2.webp', '/work/crumbs-3.webp'],
    kind: 'Bakery branding',
    year: '2026',
    tags: ['Identity', 'Retail', 'Packaging'],
    image: '/work/crumbs.webp',
    position: '50% 45%',
    href: 'https://www.behance.net/gallery/254989213/OH-CRUMBS-A-Fresh-Take-on-Bakery-Branding',
  },
  {
    name: 'Templify',
    logo: '/work/logo-templify.webp',
    logoRatio: '831 / 168',
    pitch: 'A redesign concept for the Templify website. Scroll-driven template reels, a BeatSync studio and an effects shop that sells the app before the download.',
    theme: 'templifyweb',
    swatches: ['#120a10', '#ff6a2b', '#f3f0fa', '#6c62ac'],
    image: '/work/templify-web.webp',
    position: '50% 40%',
    gallery: ['/work/templify-web-2.webp', '/work/templify-web-3.webp'],
    kind: 'Website redesign concept',
    year: '2026',
    tags: ['Concept', 'Web design', 'Development'],
    href: 'https://templify-concept-snowy.vercel.app',
  },
  {
    name: 'Templify',
    logo: '/work/logo-templify.webp',
    logoRatio: '831 / 168',
    pitch: 'A 32-second launch film for the Templify app. Every cut, swipe and zoom is locked to the beat of the drop.',
    theme: 'templify',
    swatches: ['#1a1028', '#ef4534', '#f9bc18', '#6c62ac'],
    video: '/work/templify.mp4',
    poster: '/work/templify-poster.webp',
    gallery: ['/work/templify-2.webp', '/work/templify-3.webp'],
    kind: 'Motion graphics, launch film',
    year: '2026',
    tags: ['Motion', 'Product film', 'Sound sync'],
    href: '/work/templify.mp4',
  },
]

export const process = [
  {
    title: 'Discover',
    text: 'A focused kickoff to understand your audience, ambitions and what competitors are getting wrong.',
    out: ['Workshop', 'Audit', 'Moodboards'],
  },
  {
    title: 'Define',
    text: 'We turn insight into a sharp creative direction — the idea every decision gets measured against.',
    out: ['Positioning', 'Direction', 'Roadmap'],
  },
  {
    title: 'Design',
    text: 'Fast, opinionated iterations. You see real work within days, not decks about work.',
    out: ['Identity', 'Interfaces', 'Prototypes'],
  },
  {
    title: 'Deliver & move',
    text: 'Production-ready files, built websites and motion assets — with a launch plan, not just a handoff.',
    out: ['Build', 'Motion kit', 'Launch'],
  },
]

export const faq = [
  {
    q: 'How long does a project take?',
    a: 'Brand identities typically run 3–5 weeks, websites 4–8 weeks and motion packages 1–3 weeks. You get a clear timeline before we start.',
  },
  {
    q: 'What does it cost?',
    a: 'Every engagement is scoped to your goals. After a short intro call you will receive a fixed proposal — no hourly surprises.',
  },
  {
    q: 'Do you build the websites too?',
    a: 'Yes. We design and develop, so the site you approve is the site that ships — animations and all.',
  },
  {
    q: 'Can you work with my existing brand?',
    a: 'Absolutely. We often extend or refine existing identities into new websites, products and motion systems.',
  },
]
