import { LEN, LOGOS } from './datos.js'

function Dibujo({ k, v, variante }) {
  const [src, ancho, alto, caja] = v
  return (
    <svg className={`logo logo-${variante}`} data-k={k} viewBox={caja}
         preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <image href={src} width={ancho} height={alto} />
    </svg>
  )
}

export default function Logo({ k }) {
  const L = LOGOS[k]
  if (!L) return <span className="logo logo-texto" aria-hidden="true">{LEN[k].marca ?? LEN[k].nom}</span>
  if (!L.oscuro) return <Dibujo k={k} v={L.claro} variante="unico" />
  return (
    <>
      <Dibujo k={k} v={L.claro} variante="claro" />
      <Dibujo k={k} v={L.oscuro} variante="oscuro" />
    </>
  )
}
