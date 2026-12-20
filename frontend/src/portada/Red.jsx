import { useRef } from 'react'
import useLienzo from './lienzo.js'

const TERMINOS = ['GET /', '200 OK', '0d 0a', 'HTTP-007', 'H2-050', 'SETTINGS', 'PAG-013', 'Retry-After', 'SES-005', 'RST_STREAM',
  'Idempotency-Key', 'RUT-015', '431', 'HPACK', 'SEG-020', 'Content-Length', 'OBS-010', '429', 'WINDOW_UPDATE', 'text/event-stream',
  'Host:', 'GOAWAY', '403', 'PRI * HTTP/2.0', 'Set-Cookie', '503', 'ALPN h2', 'CSRF', '413', 'Connection: close']
const ALCANCE = 190

function tejer(cuantos) {
  const al = (n) => (Math.random() * 2 - 1) * n
  const nodos = Array.from({ length: cuantos }, (_, i) => ({ x: al(1.35), y: al(1.15), z: al(1), tx: i % 2 ? null : TERMINOS[(i / 2) % TERMINOS.length] }))
  const hilos = new Map()
  nodos.forEach((a, i) => nodos
    .map((b, j) => [Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z), j])
    .sort((p, q) => p[0] - q[0]).slice(1, 4)
    .forEach(([, j]) => hilos.set(`${Math.min(i, j)}-${Math.max(i, j)}`, [i, j])))
  const lista = [...hilos.values()]
  const pulsos = Array.from({ length: 6 }, () => ({ hilo: lista[Math.floor(Math.random() * lista.length)], p: Math.random() }))
  return { nodos, hilos: lista, pulsos }
}

export default function Red() {
  const red = useRef(null)
  const giro = useRef(0)

  const lienzo = useLienzo((g, { ancho, alto, t, dt, raton, tono }) => {
    if (!ancho) return
    const cuantos = Math.round(Math.min(Math.max(ancho * alto / 13000, 28), 96))
    if (red.current?.nodos.length !== cuantos) red.current = tejer(cuantos)
    const { nodos, hilos, pulsos } = red.current
    giro.current += ((raton ? raton.x / ancho - .5 : 0) * .35 - giro.current) * Math.min(dt * 2, 1)
    const a = Math.sin(t * .06) * .5 + giro.current
    const cos = Math.cos(a), sen = Math.sin(a)
    const vistos = nodos.map((n) => {
      const z = n.z * cos - n.x * sen
      const s = 2.4 / (2.4 + z)
      return { x: ancho / 2 + (n.x * cos + n.z * sen) * s * ancho * .46, y: alto / 2 + n.y * s * alto * .5, s, tx: n.tx }
    })
    const linea = (p, q) => { g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke() }

    g.lineWidth = 1
    g.strokeStyle = tono.line2
    for (const [i, j] of hilos) {
      g.globalAlpha = Math.min(Math.max(vistos[i].s - .45, .12), .9)
      linea(vistos[i], vistos[j])
    }
    g.textBaseline = 'middle'
    for (const n of vistos) {
      const cerca = raton && Math.hypot(n.x - raton.x, n.y - raton.y) < ALCANCE
      g.globalAlpha = cerca ? 1 : Math.min(Math.max(n.s - .4, .15), .85)
      if (cerca) { g.strokeStyle = tono.ink3; linea(n, raton) }
      g.fillStyle = cerca ? tono.ink : tono.ink3
      g.fillRect(n.x - 1.5, n.y - 1.5, 3, 3)
      if (!n.tx) continue
      g.font = `500 ${(9.5 * n.s + 1).toFixed(1)}px "JetBrains Mono", monospace`
      g.fillText(n.tx, n.x + 8, n.y)
    }
    g.globalAlpha = 1
    g.fillStyle = tono.ac
    for (const p of pulsos) {
      p.p += dt * .42
      if (p.p >= 1) { p.p = 0; p.hilo = hilos[Math.floor(Math.random() * hilos.length)] }
      const o = vistos[p.hilo[0]], d = vistos[p.hilo[1]]
      g.fillRect(o.x + (d.x - o.x) * p.p - 2.5, o.y + (d.y - o.y) * p.p - 2.5, 5, 5)
    }
    if (raton) {
      g.strokeStyle = tono.line2
      linea({ x: 0, y: raton.y }, { x: ancho, y: raton.y })
      linea({ x: raton.x, y: 0 }, { x: raton.x, y: alto })
    }
  }, 30)

  return <canvas className="red" ref={lienzo} aria-hidden="true" />
}
