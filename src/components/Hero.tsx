import { ButtonLink } from './ButtonLink'
import landscape from '../assets/oman-landscape.webp'

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__content">
          <p className="hero__origin">Independent software studio · Oman</p>
          <h1 id="hero-title">Software for work.<br />And life.</h1>
          <p className="hero__lead">
            We build SaaS platforms, useful apps, and free, open-source tools
            for businesses, individuals, families, and friends.
          </p>
          <div className="actions">
            <ButtonLink href="#platforms" variant="light">Explore our software</ButtonLink>
            <ButtonLink href="#contact" variant="text">Talk to Asad</ButtonLink>
          </div>
        </div>
      </div>
      <img className="hero__landscape" src={landscape} width="2172" height="724" alt="" fetchPriority="high" />
    </section>
  )
}
