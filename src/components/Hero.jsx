import { useEffect, useRef, useState } from 'react'
import { BoltIcon } from './icons'
import MatrixBackground from './MatrixBackground'

function CountUp({ target, suffix = '', duration = 1600 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true
        observer.disconnect()
        const start = Date.now()
        const tick = () => {
          const p = Math.min((Date.now() - start) / duration, 1)
          const ease = 1 - Math.pow(1 - p, 3)
          setVal(Math.round(ease * target))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration])

  return (
    <span ref={ref} className="stat-num">
      {val}{suffix}
    </span>
  )
}

export default function Hero() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const lastLine = document.querySelector('.terminal-line:last-child .t-ok')
    if (lastLine && !lastLine.querySelector('.term-cursor')) {
      const cursor = document.createElement('span')
      cursor.className = 'term-cursor'
      cursor.style.cssText =
        'display:inline-block;width:8px;height:14px;background:var(--sky);margin-left:4px;animation:blink 1s step-end infinite;vertical-align:middle;'
      lastLine.appendChild(cursor)
      cursorRef.current = cursor
    }
    return () => { if (cursorRef.current) cursorRef.current.remove() }
  }, [])

  return (
    <section id="hero">
      <div className="hero-top">
      <MatrixBackground />
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Digital Infrastructure & Security · 2026
          </div>
          <h1 className="hero-title">
            Architectes d'infrastructures sécurisées qui{' '}
            <span className="hero-accent">tiennent la charge.</span>
          </h1>
          <div className="hero-row">
            <p className="hero-sub">
              Sky Blue Corporation conçoit, durcit et supervise les systèmes d'information des entreprises
              modernes. Du firewall au CRM sur-mesure, chaque couche — réseau, serveur, application — est
              pensée sécurité by design, robuste et prête à l'échelle.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">Démarrer un projet →</a>
              <a href="#projects" className="btn-outline">Voir nos réalisations</a>
            </div>
          </div>
        </div>
      </div>
      </div>

      <div className="hero-band">
        <div className="hero-visual">
        <div className="hero-card scanline">
          <div className="card-header">
            <div className="card-dot" style={{ background: '#ef4444' }} />
            <div className="card-dot" style={{ background: '#f59e0b' }} />
            <div className="card-dot" style={{ background: '#22c55e' }} />
            <span style={{ fontSize: '.75rem', color: 'var(--text-dim)', marginLeft: 8 }}>
              sky-blue-corp ~ secops-monitor
            </span>
          </div>
          <div className="terminal-line">
            <span className="t-prompt">$</span>
            <span className="t-cmd">docker-compose up --build -d</span>
          </div>
          <div className="terminal-line">
            <span className="t-out">✔ Network created</span>
            <span className="t-ok">DONE</span>
          </div>
          <div className="terminal-line">
            <span className="t-out">✔ nginx-proxy started</span>
            <span className="t-ok">DONE</span>
          </div>
          <div className="terminal-line">
            <span className="t-out">✔ crm-backend :3001</span>
            <span className="t-ok">DONE</span>
          </div>
          <div className="terminal-line">
            <span className="t-out">✔ SSL/TLS configured</span>
            <span className="t-ok">DONE</span>
          </div>
          <div className="terminal-line">
            <span className="t-prompt">$</span>
            <span className="t-cmd">./audit-security.sh --full</span>
          </div>
          <div className="terminal-line">
            <span className="t-out"><BoltIcon style={{ verticalAlign: -2, marginRight: 3 }} /> Firewall rules applied</span>
            <span className="t-warn">3 alerts resolved</span>
          </div>
          <div className="terminal-line" style={{ border: 'none' }}>
            <span className="t-ok">✔ System secured · Score: A+</span>
          </div>
        </div>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-index">/01</span>
            <div>
              <CountUp target={15} suffix="+" />
              <span className="stat-label">Projets livrés</span>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-index">/02</span>
            <div>
              <CountUp target={100} suffix="%" />
              <span className="stat-label">Satisfaction client</span>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-index">/03</span>
            <div>
              <CountUp target={15} suffix="+" />
              <span className="stat-label">Systèmes durcis & sécurisés</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
