import { useCallback, useEffect, useRef } from 'react'
import { ATAQUES, PAGOS, REQUISITOS, VECTORES } from '../cifras.js'
import Logo from './Logo.jsx'
import { LEN } from './datos.js'
import { quieto } from './mover.js'

const CITADOS = { go: `149/${REQUISITOS}`, cs: `154/${REQUISITOS}`, ts: `153/${REQUISITOS}` }
const H2SPEC = { py: '146/146' }
const COLUMNAS = ['tbHttp', 'tbAt', 'tbH2', 'tbPag', 'tbReq']
const FILAS = Object.keys(LEN).map((l) => [l, [`${VECTORES}/${VECTORES}`, `${ATAQUES}/${ATAQUES}`, H2SPEC[l] ?? '145/146', `${PAGOS}/${PAGOS}`, LEN[l].req ?? CITADOS[l]]])
const CELDA = 85
const byte = () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')

export default function Tabla({ t, len }) {
  const tabla = useRef(null)
  const marco = useRef(0)

  const juzgar = useCallback(() => {
    if (quieto()) return
    cancelAnimationFrame(marco.current)
    const celdas = [...tabla.current.querySelectorAll('td span')]
    const inicio = performance.now()
    let tic = 0
    const paso = (ahora) => {
      const va = (ahora - inicio) / CELDA
      const cambia = ++tic % 4 === 0
      celdas.forEach((c, i) => {
        const orden = Math.floor(i / COLUMNAS.length) + (i % COLUMNAS.length) * FILAS.length
        const falta = orden - va
        c.className = falta > 0 ? 'cruda' : falta > -4 ? 'recien' : ''
        if (falta <= 0) c.textContent = c.dataset.v
        else if (cambia || !c.dataset.r) { c.dataset.r = 1; c.textContent = `${byte()} ${byte()}` }
      })
      if (va < celdas.length + 4) marco.current = requestAnimationFrame(paso)
    }
    marco.current = requestAnimationFrame(paso)
  }, [])

  useEffect(() => {
    const vista = new IntersectionObserver(([e]) => { if (e.isIntersecting) { vista.disconnect(); juzgar() } }, { threshold: .35 })
    vista.observe(tabla.current)
    return () => { vista.disconnect(); cancelAnimationFrame(marco.current) }
  }, [juzgar])

  return (
    <table className="tabla" ref={tabla}>
      <thead>
        <tr>
          <th scope="col"><button type="button" className="enl" onClick={juzgar}>{t.tbOtra}</button></th>
          {COLUMNAS.map((c) => <th scope="col" key={c}><b>{t[c]}</b><small>{t[`${c}D`]}</small></th>)}
        </tr>
      </thead>
      <tbody>
        {FILAS.map(([l, datos]) => (
          <tr key={l} className={l === len ? 'yo' : undefined}>
            <th scope="row"><Logo k={l} /><b>{LEN[l].nom}</b></th>
            {datos.map((v, i) => <td key={COLUMNAS[i]} aria-label={v}><span data-v={v} aria-hidden="true">{v}</span></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
