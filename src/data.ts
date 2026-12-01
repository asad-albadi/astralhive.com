import {
  Code2,
  Cog,
  Network,
  ShieldCheck,
  Gauge,
  LifeBuoy,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  icon: LucideIcon
  title: string
  description: string
  detail: string
}

export const services: Service[] = [
  {
    icon: Code2,
    title: 'Apps that go with you',
    detail: 'Web · Android · Windows · Linux',
    description:
      'High-performance applications for Windows, Linux, Android, and the web — one codebase, native feel.',
  },
  {
    icon: Cog,
    title: 'Make room for better work',
    detail: 'Workflows · Automation · Integrations',
    description:
      'Custom automation that removes repetitive work and connects the tools your business already runs on.',
  },
  {
    icon: Network,
    title: 'Connect the whole picture',
    detail: 'Custom platforms · APIs · Systems',
    description:
      'End-to-end builds: point-of-sale, management platforms, APIs, and integrated back-office systems.',
  },
]

export type Highlight = {
  icon: LucideIcon
  title: string
  description: string
}

export const highlights: Highlight[] = [
  {
    icon: ShieldCheck,
    title: 'Security first',
    description:
      'Sensible defaults and hardened practices baked into every project.',
  },
  {
    icon: Gauge,
    title: 'Built for speed',
    description:
      'Optimized for fast load, low resource use, and a snappy experience.',
  },
  {
    icon: LifeBuoy,
    title: 'Direct support',
    description:
      'Talk straight to the person who built it — no ticket queues, no runaround.',
  },
]

import queuewingLogo from './assets/queuewing-logo.svg'
import lifebinderLogo from './assets/lifebinder-logo.svg'
import librapixLogo from './assets/librapix_logo.png'
import doorakLogo from './assets/doorak-logo.png'
import pixelcraftLogo from './assets/pixelcraft-logo.png'
import termcraftLogo from './assets/termcraft-logo.png'
import moviemakerLogo from './assets/moviemaker-logo.png'

export type Project = {
  name: string
  tagline: string
  description: string
  href: string
  cta: string
  tags: string[]
  category: 'saas' | 'foss'
  androidHref?: string
  badge?: string
  image?: string
  icon?: LucideIcon // fallback mark when a project has no logo image
}

export const projects: Project[] = [
  {
    name: 'QueueWing',
    category: 'saas',
    tagline: 'Manage queues in real time',
    description:
      'Real-time queue management with QR tickets, live displays, and multi-clerk support — turn waiting lines into smooth, trackable flows.',
    href: 'https://queuewing.com/',
    cta: 'Visit queuewing.com',
    tags: ['SaaS', 'Web', 'Real-time'],
    image: queuewingLogo,
  },
  {
    name: 'LifeBinder',
    category: 'saas',
    tagline: 'Keep tasks, plans, and knowledge together',
    description:
      'One place for your tasks, agenda, Vault knowledge, workspaces, and notifications — everything that runs your day, finally together.',
    href: 'https://stag.lifebinder.me/',
    cta: 'Visit LifeBinder',
    tags: ['SaaS', 'Productivity'],
    image: lifebinderLogo,
  },
  {
    name: 'Doorak',
    category: 'saas',
    tagline: 'Give customers a calmer way to wait',
    description:
      'A calmer digital waiting experience for cafés, restaurants, food trucks, and service counters.',
    href: 'https://doorak.astralhive.om/',
    cta: 'Visit Doorak',
    tags: ['SaaS', 'Web', 'Queue management'],
    image: doorakLogo,
  },
  {
    name: 'LibraPix',
    category: 'foss',
    tagline: 'Your screenshots and recordings. One local library.',
    description:
      'Browse screenshots and recordings in a gallery or timeline, organize them with tags, and create vertical shorts. Your original files stay untouched.',
    href: 'https://github.com/asad-albadi/LibraPix',
    cta: 'View on GitHub',
    tags: ['Windows', 'Linux', 'Rust'],
    image: librapixLogo,
  },
  {
    name: 'PixelCraft',
    category: 'foss',
    tagline: 'Pixel art and animation, on desktop and Android',
    description:
      'Draw pixel art, animate sprites frame by frame, and build with tiles. Editable layers and palettes travel with you, from the desktop editor to the Android app.',
    href: 'https://github.com/asad-albadi/PixelCraft',
    cta: 'View on GitHub',
    androidHref: 'https://play.google.com/store/apps/details?id=om.astralhive.pixelcraft',
    tags: ['Desktop', 'Android', 'Rust'],
    image: pixelcraftLogo,
  },
  {
    name: 'TermCraft',
    category: 'foss',
    tagline: 'One workspace for local and remote work',
    description:
      'Bring local terminals, SSH sessions, remote desktops, and file transfers together. Organize connections and keep everyday tools close in a native desktop workspace.',
    href: 'https://github.com/asad-albadi/TermCraft',
    cta: 'View on GitHub',
    tags: ['Desktop', 'Rust'],
    badge: 'Early alpha',
    image: termcraftLogo,
  },
  {
    name: 'MovieMaker.rs',
    category: 'foss',
    tagline: 'Keeping the Windows XP Movie Maker spirit alive',
    description:
      'A modern Rust project carrying forward the familiar Windows XP Movie Maker experience. Arrange clips on a storyboard, add music and titles, open supported legacy projects, and export your movie.',
    href: 'https://github.com/asad-albadi/MovieMaker.rs',
    cta: 'View on GitHub',
    tags: ['Windows', 'Linux', 'Rust'],
    image: moviemakerLogo,
  },
  {
    name: 'streamdock-n3',
    category: 'foss',
    tagline: 'Stream Dock N3 on Linux',
    description:
      'A Linux controller and diagnostics tool for the FHOOU / Mirabox Stream Dock N3 macro pad. Open source, built in Python.',
    href: 'https://github.com/asad-albadi/streamdock-n3',
    cta: 'View on GitHub',
    tags: ['Linux', 'Python', 'Open source'],
    icon: LayoutGrid,
  },
]

export const saasProjects = projects.filter((project) => project.category === 'saas')
export const fossProjects = projects.filter((project) => project.category === 'foss')

export const social = {
  linktree: 'https://linktr.ee/astralhive',
  portfolio: 'https://asadalbadi.dev/',
}

export const navigation = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export const principles = [
  {
    title: 'A direct line to the builder',
    description:
      'No layers between your idea and the person bringing it to life. Clear communication, honest answers, shared context.',
  },
  {
    title: 'Progress you can see',
    description:
      'Small iterations and frequent demos keep the work grounded in what matters. We learn, refine, and move forward together.',
  },
  {
    title: 'Ownership beyond launch',
    description:
      'Design, development, deployment, and ongoing care. One point of responsibility for the whole journey.',
  },
]
