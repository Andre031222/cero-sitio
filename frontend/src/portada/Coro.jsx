import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import Iso from './Iso.jsx'
import { LEN } from './datos.js'
import useLienzo from './lienzo.js'
import useCoro, { VOCES, callar, cantar, decir, llevado, onda, palabrasDe } from './coro.js'

const TODAS = [...VOCES, 'juez']
const AIRE = 70
const PUNTOS = 256

export function Frase({ idioma, quien, suena }) {
  const caja = useRef(null)
  const palabras = palabrasDe(idioma, quien)

  useEffect(() => {
    const hijos = [...caja.current.children]
    if (!suena) { hijos.forEach((h) => { h.className = 'dicha' }); return }
    let marco = 0
    const paso = () => {
      const t = llevado() + .06
      const ahora = palabras.findLastIndex(([, cuando]) => cuando <= t)
      hijos.forEach((h, i) => { h.className = i === ahora ? 'dicha ahora' : i < ahora ? 'dicha' : '' })
      marco = requestAnimationFrame(paso)
    }
    paso()
    return () => cancelAnimationFrame(marco)
  }, [suena, palabras])

  return (
    <span className="frase" ref={caja} aria-label={palabras.map(([p]) => p).join(' ')}>
      {palabras.map(([p], i) => <span key={i} aria-hidden="true">{p} </span>)}
    </span>
  )
}

export function Altavoz({ suena }) {
  return (
    <svg className="altavoz" viewBox="0 0 16 16" aria-hidden="true">
      {suena
        ? <path d="M4 4h8v8H4z" fill="currentColor" />
        : <path d="M4.5 2.5v11l9-5.5z" fill="currentColor" />}
    </svg>
  )
}

function Trazos({ filas }) {
  const estelas = useRef({})
  const lienzo = useLienzo((g, { ancho, t, raton, tono }) => {
    const botones = filas.current?.querySelectorAll('button')
    botones?.forEach((b, i) => {
      const k = TODAS[i]
      const y = b.offsetTop + b.offsetHeight + AIRE
      const datos = onda(k)
      const estela = (estelas.current[k] ??= [])
      if (datos) {
        const salto = Math.floor(datos.length / PUNTOS)
        estela.unshift(Float32Array.from({ length: PUNTOS }, (_, p) => {
          let suma = 0
          for (let j = 0; j < salto; j++) suma += datos[p * salto + j] / 128 - 1
          return Math.tanh(suma / salto * 1.9)
        }))
        estela.length = Math.min(estela.length, 7)
      } else estela.pop()
      const alto = b.classList.contains('on') ? 92 : 40
      const trazar = (altura) => {
        g.beginPath()
        for (let p = 0; p <= PUNTOS; p++) {
          const u = p / PUNTOS
          const x = u * ancho
          const tira = raton ? Math.exp(-(((x - raton.x) / 70) ** 2)) * Math.max(0, 1 - Math.abs(raton.y - y) / 34) * (raton.y - y) : 0
          g.lineTo(x, y + altura(u, p) * Math.sin(u * Math.PI) + tira)
        }
        g.stroke()
      }
      g.lineWidth = 1
      if (!estela.length) {
        const viaje = ((t * .16 + i * .37) % 1.6) - .3
        g.strokeStyle = tono.line2
        trazar((u) => Math.sin((u - viaje) * 190) * 9 * Math.exp(-(((u - viaje) / .018) ** 2)))
        return
      }
      g.strokeStyle = tono.ac
      for (let h = estela.length - 1; h >= 0; h--) {
        g.globalAlpha = h ? .34 - h * .04 : 1
        g.lineWidth = h ? 1 : 1.6
        trazar((_, p) => (estela[h][p] ?? 0) * alto)
      }
      g.globalAlpha = 1
    })
  })
  return <canvas ref={lienzo} style={{ top: -AIRE, height: `calc(100% + ${AIRE * 2}px)` }} aria-hidden="true" />
}

export default function Coro({ t, idioma, len, alLen }) {
  const { quien } = useCoro()
  const [abierta, setAbierta] = useState(len)
  const [pedido, setPedido] = useState(false)
  const filas = useRef(null)
  const enCoro = quien === 'coro'

  useEffect(() => { setAbierta(len) }, [len])
  useEffect(() => callar, [idioma])

  const pedir = () => {
    if (enCoro) { callar(); return }
    setPedido(true)
    cantar(idioma)
  }

  const tocar = (k) => {
    setPedido(false)
    if (quien === k) { callar(); return }
    setAbierta(k)
    if (k !== 'juez') alLen(k)
    decir(idioma, k)
  }

  return (
    <section className="coro" id="voces">
      <div className="w">
        <div className="coro-cab" data-revelar>
          <h2>{t.coT}</h2>
          <div>
            <p>{t.coG}</p>
            <button type="button" className="btn" onClick={pedir}>
              <Altavoz suena={enCoro} /><code>GET /saludo/mundo</code>
            </button>
          </div>
        </div>
        <div className={pedido ? 'trazos pedido' : 'trazos'} ref={filas}>
          {TODAS.map((k, i) => {
            const on = abierta === k && !pedido
            const suena = quien === k
            const nombre = k === 'juez' ? t.juez : LEN[k].nom
            return (
              <button type="button" key={k} style={{ '--i': i }} className={on ? 'on' : undefined}
                      onClick={() => tocar(k)} aria-pressed={suena} aria-label={`${suena ? t.coCalla : t.coOye} ${nombre}`}>
                <span className="teja">{k === 'juez' ? <Iso /> : <Logo k={k} />}</span>
                <b>{nombre}</b>
                <code>{k === 'juez' ? t.coOcho : '{"saludo":"hola, mundo"}'}</code>
                <Altavoz suena={suena} />
                {on && <Frase idioma={idioma} quien={k} suena={suena} />}
              </button>
            )
          })}
          <Trazos filas={filas} />
        </div>
        <p className="coro-nota">{t.coNota}</p>
      </div>
    </section>
  )
}
