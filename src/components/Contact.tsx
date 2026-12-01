import { ButtonLink } from './ButtonLink'
import { social } from '../data'

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <h3 id="contact-heading">Have a project in mind?</h3>
      <p>A new app, a connected system, or a process that could work better. Tell us what you have in mind.</p>
      <ButtonLink href={social.linktree} external>Let’s talk about it</ButtonLink>
      <p className="contact__note">Choose your preferred way to connect on Linktree.</p>
    </section>
  )
}
