import { useEffect, useRef } from 'react'

/*
  Fond Matrix — version éditoriale.
  Colonnes de libellés techniques en JetBrains Mono, monochrome bleu ciel,
  sur fond transparent. Le canvas reste confiné au Hero et un masque CSS
  l'efface derrière le titre et le texte pour préserver la lisibilité.
  Pause hors écran / onglet masqué, image fixe si "réduire les animations".
*/

const LABELS = [
  'REACT', 'DOCKER', 'NODE.JS', 'PYTHON', 'LINUX', 'NGINX', 'MONGODB', 'POSTGRESQL',
  'REDIS', 'GITHUB', 'VERCEL', 'DOKPLOY', 'GRAFANA', 'N8N', 'SHOPIFY', 'STRIPE',
  'SPLUNK', 'PFSENSE', 'SURICATA', 'WIRESHARK', 'ASTERISK', 'GA4', 'BASH', 'GIT',
  'UBUNTU', 'VMWARE', 'ELK', 'SOC', 'PHP', 'REST API', 'ACTIVE DIR.', 'PROMETHEUS',
  "LET'S ENCRYPT", 'GH ACTIONS', 'SYSMON', 'IAM', 'TLS 1.3', 'WAF', 'SIEM', 'VPN',
  'FIREWALL', 'IDS/IPS', 'MFA', 'BACKUP', 'SSH', 'CRON', 'UPTIME', 'AUDIT',
]

const FPS = 18
const INTERVAL = 1000 / FPS

function readColors() {
  const s = getComputedStyle(document.documentElement)
  const sky = s.getPropertyValue('--sky').trim() || '#5cb8f5'
  const head = s.getPropertyValue('--text').trim() || '#eef1f4'
  return { sky, head }
}

export default function MatrixBackground({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let animId = 0, lastTime = 0, running = false, visible = true
    let w = 0, h = 0, zone = 0, colW = 0, rowH = 0, cols = 0
    let drops = [], idx = [], speeds = []
    let colors = readColors()

    function init() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = parent.getBoundingClientRect()
      w = rect.width; h = rect.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const mobile = w < 640
      // --matrix-zone (CSS) limite la hauteur de chute, ex. une bande sur mobile
      zone = Math.min(h, parseFloat(getComputedStyle(canvas).getPropertyValue('--matrix-zone')) || h)
      colW = mobile ? 84 : 128
      rowH = mobile ? 20 : 22
      cols = Math.ceil(w / colW)
      drops  = Array.from({ length: cols }, () => Math.random() * zone)
      idx    = Array.from({ length: cols }, () => Math.floor(Math.random() * LABELS.length))
      speeds = Array.from({ length: cols }, () => 0.5 + Math.random() * 0.9)
      ctx.font = `500 ${mobile ? 10 : 11}px "JetBrains Mono", ui-monospace, monospace`
      ctx.textBaseline = 'top'
      ctx.clearRect(0, 0, w, h)
    }

    function step() {
      // Efface progressivement en gardant le canvas transparent (traînée)
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.16)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'source-over'

      for (let i = 0; i < cols; i++) {
        const x = i * colW + 8
        const y = Math.floor(drops[i] / rowH) * rowH
        // libellé précédent repassé en bleu ciel, tête en couleur texte
        ctx.fillStyle = colors.sky
        ctx.fillText(LABELS[(idx[i] + LABELS.length - 1) % LABELS.length], x, y - rowH)
        ctx.fillStyle = colors.head
        ctx.fillText(LABELS[idx[i]], x, y)

        const before = Math.floor(drops[i] / rowH)
        drops[i] += speeds[i] * 4
        if (Math.floor(drops[i] / rowH) !== before) idx[i] = (idx[i] + 1) % LABELS.length

        if (drops[i] > zone + rowH * (zone < h ? 1 : 4) && Math.random() > (zone < h ? 0.8 : 0.94)) {
          drops[i] = -Math.random() * zone * 0.3
          idx[i] = Math.floor(Math.random() * LABELS.length)
          speeds[i] = 0.5 + Math.random() * 0.9
        }
      }
    }

    function staticFrame() {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < cols; i++) {
        const x = i * colW + 8
        for (let y = (i * 37) % (rowH * 6); y < zone; y += rowH * (3 + (i % 4))) {
          ctx.fillStyle = colors.sky
          ctx.fillText(LABELS[(i * 7 + y) % LABELS.length], x, y)
        }
      }
    }

    function draw(ts) {
      if (!running) return
      animId = requestAnimationFrame(draw)
      if (ts - lastTime < INTERVAL) return
      lastTime = ts
      step()
    }

    function start() {
      if (reduced) { staticFrame(); return }
      if (running || !visible || document.hidden) return
      running = true
      animId = requestAnimationFrame(draw)
    }
    function stop() { running = false; cancelAnimationFrame(animId) }

    init()
    start()

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visible ? start() : stop()
    })
    io.observe(parent)

    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    let lastWidth = parent.getBoundingClientRect().width
    const ro = new ResizeObserver(() => {
      const nw = parent.getBoundingClientRect().width
      const nh = parent.getBoundingClientRect().height
      if (Math.abs(nw - lastWidth) > 1 || Math.abs(nh - h) > 40) {
        lastWidth = nw
        init()
        if (reduced) staticFrame()
      }
    })
    ro.observe(parent)

    const mo = new MutationObserver(() => {
      colors = readColors()
      ctx.clearRect(0, 0, w, h)
      if (reduced) staticFrame()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      stop()
      io.disconnect(); ro.disconnect(); mo.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={`matrix-bg ${className}`} />
}
