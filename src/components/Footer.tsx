import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { social } from '../data'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="brand-link" aria-label="Astral Hive home"><Logo /></a>
        <p>© {new Date().getFullYear()} Astral Hive · Oman</p>
        <nav aria-label="Elsewhere">
          <a href={social.portfolio} target="_blank" rel="noopener noreferrer">
            Developer portfolio <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={social.linktree} target="_blank" rel="noopener noreferrer">
            All links <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="#top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </nav>
      </div>
    </footer>
  )
}
