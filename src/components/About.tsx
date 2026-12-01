import { ButtonLink } from './ButtonLink'
import { Contact } from './Contact'
import { social } from '../data'

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="container about__layout">
        <div className="about__intro">
          <h2 id="about-heading">A direct line<br />to the person building it.</h2>
          <p>
            Astral Hive is an independent software studio in Oman, led by
            Asad Al Badi. You work directly with the person designing,
            building, and maintaining your software.
          </p>
          <ButtonLink variant="text" href={social.portfolio} external>Meet Asad</ButtonLink>
        </div>
        <Contact />
      </div>
    </section>
  )
}
