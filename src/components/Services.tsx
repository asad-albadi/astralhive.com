import { services } from '../data'

export function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-heading">
      <div className="container services__layout">
        <div>
          <h2 id="services-heading">Custom software,<br />built with you.</h2>
          <p className="services__intro">Have an idea to build, a process to simplify, or tools that need to work together? We can help.</p>
        </div>
        <div className="services__list">
          {services.map((service) => (
            <article className="service" key={service.title}>
              <service.icon size={25} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="service__detail">{service.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
