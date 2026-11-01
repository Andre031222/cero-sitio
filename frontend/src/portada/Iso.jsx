const CARAS = [
  ['20,17 64,5 62,27 26,32', '#30353d'],
  ['64,5 77,25 75,37 62,27', '#1a1d22'],
  ['20,17 26,32 38,72 9,62 10,38', '#23272e'],
  ['62,27 75,37 91,47 74,57', '#2a2f37'],
  ['74,57 91,47 85,80', '#1c1f25'],
  ['74,57 85,80 70,95 47,89', '#121419'],
  ['38,72 74,57 47,89 18,92', '#2b2f36'],
  ['9,62 38,72 18,92', '#1d2026'],
  ['26,32 62,27 74,57 38,72', '#0d0f12'],
]

export function Letras(props) {
  return (
    <g {...props}>
      <text x="50" y="55" textAnchor="middle" fontFamily="Sora,system-ui,sans-serif" fontWeight="700"
            fontSize="21" fill="#ffffff" letterSpacing="-1">Ce</text>
      <text x="50" y="64" textAnchor="middle" fontFamily="Sora,system-ui,sans-serif" fontWeight="600"
            fontSize="4.4" fill="#ffffff" letterSpacing="1.6">CERO</text>
    </g>
  )
}

export function Caras({ clase, refs }) {
  return CARAS.map(([p, f], i) => (
    <polygon key={p} className={clase} points={p} fill={f}
             ref={refs ? (n) => { refs.current[i] = n } : undefined} />
  ))
}

export default function Iso({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <Caras />
      <polyline points="20,17 64,5 62,27 74,57" fill="none" stroke="#22d3ee" strokeWidth=".9" />
      <polygon points="7,64 27,59 33,81 15,95" fill="#22d3ee" />
      <polygon points="7,64 27,59 21,79" fill="#7ae8f7" />
      <Letras />
    </svg>
  )
}
