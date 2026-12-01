import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from 'lucide-react'
import type { FossProject } from '../data'

const ROTATION_INTERVAL = 7000

export function FossShowcase({ projects }: { projects: FossProject[] }) {
  const [selected, setSelected] = useState(0)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const container = useRef<HTMLDivElement>(null)
  const rotationIntent = useRef<boolean | null>(null)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPreferenceChange = () => {
      if (preference.matches) setPlaying(false)
    }
    const onVisibilityChange = () => setPageVisible(!document.hidden)
    preference.addEventListener('change', onPreferenceChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 },
    )
    if (container.current) observer.observe(container.current)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', onPreferenceChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  useEffect(() => {
    if (!visible) return
    // Cache the real images so changing projects doesn't show the previous image.
    projects.forEach((project) => {
      const image = new Image()
      image.src = project.screenshot.src
    })
  }, [visible, projects])

  useEffect(() => {
    if (!playing || hovered || !visible || !pageVisible || projects.length < 2) return
    const timer = window.setInterval(() => {
      setSelected((index) => (index + 1) % projects.length)
    }, ROTATION_INTERVAL)
    return () => window.clearInterval(timer)
  }, [playing, hovered, visible, pageVisible, projects.length])

  const project = projects[selected]
  if (!project) return null

  const select = (index: number) => {
    setSelected((index + projects.length) % projects.length)
    setPlaying(false)
  }

  return (
    <div
      ref={container}
      className="foss-showcase"
      role="region"
      aria-roledescription="carousel"
      aria-label="Open-source project screenshots"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false) }}
      onFocusCapture={() => setPlaying(false)}
    >
      <div className="foss-showcase__selectors" role="group" aria-label="Choose a project">
        {projects.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className="foss-showcase__selector"
            aria-label={`Show ${item.name}`}
            aria-pressed={selected === index}
            aria-controls="foss-project-display"
            aria-describedby={`foss-purpose-${index}`}
            onClick={() => select(index)}
          >
            <span className="foss-showcase__icon">
              {item.image ? (
                <img src={item.image} width="40" height="40" alt="" />
              ) : item.icon ? (
                <item.icon size={30} strokeWidth={1.5} aria-hidden="true" />
              ) : null}
            </span>
            <span className="foss-showcase__name">{item.name}</span>
            <span className="foss-showcase__purpose" id={`foss-purpose-${index}`}>{item.purpose}</span>
          </button>
        ))}
      </div>
      <div className="foss-showcase__display" id="foss-project-display" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        <figure>
          <div className="foss-showcase__image">
            <img key={project.name} src={project.screenshot.src} alt={project.screenshot.alt} width="1440" height="900" loading="lazy" />
          </div>
          <div className="foss-showcase__controls" role="group" aria-label="Slideshow controls">
            <button
              type="button"
              className="foss-showcase__rotation"
              onPointerDown={() => { rotationIntent.current = !playing }}
              onPointerCancel={() => { rotationIntent.current = null }}
              onPointerLeave={() => { rotationIntent.current = null }}
              onClick={() => {
                setPlaying(rotationIntent.current ?? !playing)
                rotationIntent.current = null
              }}
              aria-label={playing ? 'Pause slideshow' : 'Resume slideshow'}
            >
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <span className="foss-showcase__position">{selected + 1} / {projects.length}</span>
            <button type="button" onClick={() => select(selected - 1)} aria-label="Previous project">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => select(selected + 1)} aria-label="Next project">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
          <figcaption>
            <div className="foss-showcase__title">
              <h3>{project.name}</h3>
              {project.badge && <span className="badge">{project.badge}</span>}
            </div>
            <p>{project.description}</p>
            <div className="foss-showcase__links">
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {project.androidHref && (
                <a href={project.androidHref} target="_blank" rel="noopener noreferrer">
                  Get it on Google Play <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              <a href={project.screenshot.src} target="_blank" rel="noopener noreferrer" className="foss-showcase__full-size">
                Open screenshot <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
