import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="fade-up">
          <div className="tag">Nos services</div>
          <h2 className="section-title">
            Infrastructure & sécurité,<br />
            <span className="gradient-text">au cœur de chaque projet.</span>
          </h2>
          <p className="section-sub">
            Chaque couche de votre infrastructure digitale — réseau, serveur, application — est
            durcie et supervisée dès la conception, avec la rigueur d'un cabinet de conseil international.
          </p>
        </div>
        <ol className="services-list fade-up">
          {services.map((s, i) => (
            <li key={s.id} className={`service-row${s.featured ? ' featured' : ''}`}>
              <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="service-main">
                <h3>
                  {s.title}
                  {s.featured && <span className="feature-badge">Core</span>}
                </h3>
                <p>{s.description}</p>
                <div className="service-tags">
                  {s.tags.map((t) => (
                    <span className="stag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <span className="service-arrow" aria-hidden="true">→</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
