// Real projects from https://github.com/arcebal (excluded: paranoid, Rai-s_Birthday,
// CeballosMyFirstAuthentication, Ceballos-Chapter1, winflags, stream-my-files).
// Sorted newest first by last push date on GitHub.
// All projects use real screenshots from /public/shots.

export const projects = [
  {
    slug: 'pill-reminder',
    title: "Pill o'Clock",
    year: '2026',
    role: 'Mobile and IoT',
    stack: ['Flutter', 'Dart', 'ESP32', 'Supabase'],
    summary:
      'Android companion for a three-compartment ESP32 pill box. Set per-compartment reminders, confirm doses, and review adherence. Talks to the box over local Wi-Fi and syncs history to Supabase.',
    images: ['/shots/pill-1.png', '/shots/pill-2.png', '/shots/pill-3.png', '/shots/pill-4.png', '/shots/pill-5.png'],
    portrait: true,
    live: '',
    repo: 'https://github.com/arcebal/SmartPillReminder',
  },
  {
    slug: 'finance-reminder',
    title: 'DUE',
    year: '2026',
    role: 'Mobile',
    stack: ['Dart', 'Flutter', 'Supabase', 'Android'],
    summary:
      'Android-first Flutter app backed by Supabase. Tracks recurring expenses and one-time dues with auth, no separate backend.',
    portrait: true,
    images: ['/shots/finance-app-1.jpg', '/shots/finance-app-2.jpg', '/shots/finance-app-3.jpg', '/shots/finance-app-4.jpg'],
    live: '',
    repo: 'https://github.com/arcebal/FinanceTrackeRmobile',
  },
  {
    slug: 'airasworld',
    title: 'AirasWorld',
    year: '2026',
    role: 'Frontend',
    stack: ['JavaScript', 'Three.js', 'Vite'],
    summary:
      'A small explorable birthday world built for someone I love. Messages, floating islands, and a camera that follows the story.',
    live: 'https://airasworld-theta.vercel.app/',
    repo: 'https://github.com/arcebal/airasWorld',
    images: ['/shots/airasworld-2.jpg', '/shots/airasworld-1.jpg', '/shots/airasworld-3.jpg'],
  },
  {
    slug: 'gaming-hub',
    title: 'JMK Gaming Hub',
    year: '2026',
    role: 'Frontend',
    stack: ['React', 'TypeScript', 'Vite', 'OGL', 'GLSL'],
    summary:
      'Advertising site for a PisoNet gaming hub: rules, gallery, announcements, contact. Ships an animated ferrofluid WebGL background.',
    live: 'https://jmkgaminghub.vercel.app',
    repo: 'https://github.com/arcebal/JMKGAMINGHUB',
    images: ['/shots/gaming-hub-1.jpg', '/shots/gaming-hub-2.jpg', '/shots/gaming-hub-3.jpg'],
  },
  {
    slug: 'qr-ordering',
    title: 'Mini QR Ordering System',
    year: '2026',
    role: 'Full stack',
    stack: ['PHP', 'Laravel', 'Blade', 'Tailwind', 'MySQL', 'Cloudinary'],
    summary:
      'Kusina Ni Aira: scan a QR, order without an account, track status. Admin dashboard manages catalog, stock, payments, and PDF/Excel reports.',
    live: '',
    repo: 'https://github.com/arcebal/mini-qr-ordering-system',
    images: ['/shots/mini-qr-1.jpg', '/shots/mini-qr-2.jpg', '/shots/mini-qr-3.jpg'],
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    year: '2026',
    role: 'Design and build',
    stack: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    summary:
      'This site. A poster-grade shell around ten projects, with a film strip of work in the first viewport.',
    live: 'https://johnclifford.vercel.app/',
    repo: 'https://github.com/arcebal/johnclifford',
    images: ['/shots/portfolio-1.jpg', '/shots/portfolio-2.jpg', '/shots/portfolio-3.jpg'],
  },
  {
    slug: 'resume',
    title: 'Interactive Résumé',
    year: '2026',
    role: 'Design and build',
    stack: ['React', 'Vite', 'CSS'],
    summary:
      'A résumé you can read in a minute or explore for ten. The same facts as the PDF, arranged for a screen.',
    images: ['/shots/resume-1.jpg', '/shots/resume-2.jpg', '/shots/resume-3.jpg'],
    live: '',
    repo: '',
  },
  {
    slug: 'personal-finance-tracker',
    title: 'Personal Finance Tracker',
    year: '2026',
    role: 'Full stack',
    stack: ['PHP', 'Laravel', 'MySQL', 'Tailwind', 'Vite', 'Alpine.js', 'Chart.js'],
    summary:
      'Laravel tracker with account, transaction, budget, and reporting flows. Password reset runs through Brevo SMTP and queued notifications.',
    live: '',
    repo: 'https://github.com/arcebal/PersonalFinanceTracker',
    images: ['/shots/finance-1.jpg', '/shots/finance-2.jpg', '/shots/finance-3.jpg'],
  },
  {
    slug: 'inventory',
    title: 'Inventory Management System',
    year: '2025',
    role: 'Full stack',
    stack: ['PHP', 'Laravel', 'MySQL', 'Tailwind', 'Alpine.js', 'Chart.js'],
    summary:
      'Laravel app for stock in/out, supplier records, and low-stock tracking with a Blade admin interface.',
    live: '',
    repo: 'https://github.com/arcebal/Inventory_Management_System',
    images: ['/shots/inventory-1.jpg', '/shots/inventory-2.jpg', '/shots/inventory-3.jpg'],
  },
  {
    slug: 'commerce',
    title: 'E-Commerce Platform',
    year: '2025',
    role: 'Full stack',
    stack: ['PHP', 'Laravel', 'Livewire', 'Filament', 'Stripe', 'MySQL', 'Tailwind'],
    summary:
      'Laravel storefront with catalog, cart, checkout, and an admin side for products, orders, and stock.',
    images: ['/shots/ecommerce-1.jpg', '/shots/ecommerce-2.jpg', '/shots/ecommerce-3.jpg'],
    live: '',
    repo: 'https://github.com/arcebal/E-commerce',
  },
]
