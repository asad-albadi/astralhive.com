import {
  Code2,
  Cog,
  Network,
  LayoutGrid,
  Blocks,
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
    title: 'Web, desktop, and Android apps',
    detail: 'Web · Android · Windows · Linux',
    description:
      'Applications built around the way you work, for the web, Android, Windows, and Linux.',
  },
  {
    icon: Cog,
    title: 'Automation and integrations',
    detail: 'Workflows · Automation · Integrations',
    description:
      'Custom automation that removes repetitive work and connects the tools your business already runs on.',
  },
  {
    icon: Network,
    title: 'Platforms and connected systems',
    detail: 'Custom platforms · APIs · Systems',
    description:
      'End-to-end builds: point-of-sale, management platforms, APIs, and integrated back-office systems.',
  },
]

import queuewingLogo from './assets/queuewing-logo.svg'
import lifebinderLogo from './assets/lifebinder-logo.svg'
import librapixLogo from './assets/librapix_logo.png'
import doorakLogo from './assets/doorak-logo.png'
import pixelcraftLogo from './assets/pixelcraft-logo.png'
import termcraftLogo from './assets/termcraft-logo.png'
import moviemakerLogo from './assets/moviemaker-logo.png'

import pixelcraftScreenshot from './assets/screenshots/pixelcraft.webp'
import librapixScreenshot from './assets/screenshots/librapix.webp'
import termcraftScreenshot from './assets/screenshots/termcraft.webp'
import moviemakerScreenshot from './assets/screenshots/moviemaker.webp'
import streamdockScreenshot from './assets/screenshots/streamdock.webp'
import neobrixScreenshot from './assets/screenshots/neobrix.webp'

type ProjectBase = {
  name: string
  tagline: string
  description: string
  href: string
  cta: string
  tags: string[]
  androidHref?: string
  badge?: string
  image?: string
  icon?: LucideIcon // fallback mark when a project has no logo image
}

export type FossProject = ProjectBase & {
  category: 'foss'
  purpose: string
  screenshot: { src: string; alt: string }
}

export type Project = (ProjectBase & { category: 'saas' }) | FossProject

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
    tagline: 'Your tasks, schedule, and records in one workspace',
    description:
      'A shared workspace for families, friends, and teams — with tasks, a calendar, Vault notes and records, and reminders together in a calm, paper-inspired interface.',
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
    name: 'PixelCraft',
    category: 'foss',
    purpose: 'Pixel art · Desktop & Android',
    screenshot: { src: pixelcraftScreenshot, alt: 'PixelCraft pixel art editor on desktop, Android tablet, and phone' },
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
    name: 'LibraPix',
    category: 'foss',
    purpose: 'Local media library',
    screenshot: { src: librapixScreenshot, alt: 'LibraPix screenshot and recording library in gallery view' },
    tagline: 'Your screenshots and recordings. One local library.',
    description:
      'Browse screenshots and recordings in a gallery or timeline, organize them with tags, and create vertical shorts. Your original files stay untouched.',
    href: 'https://github.com/asad-albadi/LibraPix',
    cta: 'View on GitHub',
    tags: ['Windows', 'Linux', 'Rust'],
    image: librapixLogo,
  },
  {
    name: 'TermCraft',
    category: 'foss',
    purpose: 'Terminals & remote work',
    screenshot: { src: termcraftScreenshot, alt: 'TermCraft saved connections and remote-session workspace' },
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
    purpose: 'The Movie Maker experience, kept alive',
    screenshot: { src: moviemakerScreenshot, alt: 'MovieMaker.rs video editor with preview, storyboard clips, and soundtrack' },
    tagline: 'Keeping the Windows XP Movie Maker spirit alive',
    description:
      'A modern Rust project carrying forward the familiar Windows XP Movie Maker experience. Arrange clips on a storyboard, add music and titles, open supported legacy projects, and export your movie.',
    href: 'https://github.com/asad-albadi/MovieMaker.rs',
    cta: 'View on GitHub',
    tags: ['Windows', 'Linux', 'Rust'],
    image: moviemakerLogo,
  },
  {
    name: 'NeoBrix',
    category: 'foss',
    purpose: 'A bold Linux desktop',
    screenshot: { src: neobrixScreenshot, alt: 'NeoBrix Linux desktop with its system control center in the dawn palette' },
    tagline: 'A neo-brutalist desktop for Hyprland',
    description:
      'A complete Linux desktop built with Hyprland and Quickshell. A launcher, workspaces, notifications, and system controls share bold outlines, hard shadows, and coordinated dawn and dusk themes.',
    href: 'https://github.com/asad-albadi/NeoBrix',
    cta: 'View on GitHub',
    tags: ['Linux', 'Hyprland', 'Quickshell'],
    icon: Blocks,
  },
  {
    name: 'streamdock-n3',
    category: 'foss',
    purpose: 'Stream Dock N3 for Linux',
    screenshot: { src: streamdockScreenshot, alt: 'streamdock-n3 GTK configuration interface for LCD keys, buttons, and knobs' },
    tagline: 'Stream Dock N3 on Linux',
    description:
      'A Linux daemon and GTK interface for the Stream Dock N3. Configure its LCD keys, buttons, and knobs for commands, media, volume, and workspaces.',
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
  { href: '#platforms', label: 'Platforms' },
  { href: '#open-source', label: 'Open source' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]
