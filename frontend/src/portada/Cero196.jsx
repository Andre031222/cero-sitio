import { useRef } from 'react'
import { REQUISITOS } from '../cifras.js'
import { LEN } from './datos.js'
import { onda } from './coro.js'
import useLienzo from './lienzo.js'

const BLOQUES = [['HTTP', 33, 'HTTP/1.1'], ['H2', 61, 'HTTP/2'], ['RUT', 38, 'bRut'], ['SEG', 28, 'bSeg'], ['SES', 13, 'bSes'], ['OBS', 23, 'bObs']]
const LINEAS = BLOQUES.flatMap(([b, n, rotulo]) => Array.from({ length: n }, (_, i) => ({ b, rotulo, id: `${b}-${String(i + 1).padStart(3, '0')}` })))

export default function Cero196({ t, habla }) {
  const cifra = useRef(null)
  const nota = useRef(null)
  const largos = useRef(LINEAS.map(() => 0))

  const lienzo = useLienzo((g, { ancho, alto, t: tiempo, raton, tono }) => {
    const m = Math.min(ancho / .86, alto)
    const cx = ancho / 2, cy = alto / 2
    const datos = habla ? onda(habla) : null
    let elegida = -1
    if (raton && !datos) {
      const giro = Math.atan2((raton.y - cy) / 1.28, raton.x - cx) + Math.PI / 2
      elegida = Math.floor(((giro / (Math.PI * 2) + 1) % 1) * LINEAS.length)
    }
    const bloque = LINEAS[elegida]?.b
    LINEAS.forEach((l, i) => {
      const ang = (i + .5) / LINEAS.length * Math.PI * 2 - Math.PI / 2
      const lejos = Math.min(Math.abs(i - elegida), LINEAS.length - Math.abs(i - elegida))
      const meta = datos
        ? Math.abs(datos[i * 5] / 128 - 1) * 1.5
        : elegida < 0 ? .07 * (1 + Math.sin(ang * 3 + tiempo * 1.1)) : Math.exp(-((lejos / 5) ** 2)) * .62
      largos.current[i] += (Math.min(meta, 1) - largos.current[i]) * .22
      const dentro = m * .25, fuera = m * (.335 + largos.current[i] * .11)
      const x = Math.cos(ang), y = Math.sin(ang) * 1.28
      g.lineWidth = i === elegida ? 2.5 : 1.25
      g.strokeStyle = i === elegida || datos ? tono.ac : bloque && bloque !== l.b ? tono.line2 : tono.ink
      g.beginPath()
      g.moveTo(cx + x * dentro, cy + y * dentro)
      g.lineTo(cx + x * fuera, cy + y * fuera)
      g.stroke()
    })
    const l = LINEAS[elegida]
    const grande = habla ? LEN[habla].nom : l?.id ?? String(REQUISITOS)
    const chica = habla ? '200 OK' : l ? t[l.rotulo] ?? l.rotulo : t.ceroN
    if (cifra.current.textContent !== grande) cifra.current.textContent = grande
    if (nota.current.textContent !== chica) nota.current.textContent = chica
  })

  return (
    <figure className="cero196">
      <canvas ref={lienzo} aria-hidden="true" />
      <div aria-hidden="true"><b ref={cifra}>{REQUISITOS}</b><span ref={nota}>{t.ceroN}</span></div>
      <figcaption>{t.ceroG}</figcaption>
    </figure>
  )
}
