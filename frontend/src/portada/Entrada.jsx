import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Tema from '../Tema.jsx'
import Iso, { Caras, Letras } from './Iso.jsx'
import Logo from './Logo.jsx'
import { CASOS, LEN } from './datos.js'
import { estadoDe } from './estado.js'
import { quieto } from './mover.js'
import useVoz, { pararVoz } from './voz.js'

const BYTES = [
  ['java', '47 45 54 20 2f 20 48 54 54 50 2f 31 2e 31 0d 0a 48 6f 73 74 3a 20'],
  ['rust', '50 52 49 20 2a 20 48 54 54 50 2f 32 2e 30 0d 0a 0d 0a 53 4d 0d 0a'],
  ['cpp', '00 00 12 04 00 00 00 00 00 00 03 00 00 00 64 00 04 00 00 ff ff'],
  ['py', '55 70 67 72 61 64 65 3a 20 77 65 62 73 6f 63 6b 65 74 0d 0a'],
  ['php', '50 4f 53 54 20 2f 70 61 67 6f 73 20 48 54 54 50 2f 31 2e 31 0d 0a'],
  ['go', '47 45 54 20 2f 73 61 6c 75 64 6f 2f 61 6e 61 20 48 54 54 50 2f 31 2e 31'],
  ['cs', '47 45 54 20 2f 20 48 54 54 50 2f 31 2e 31 0d 0a 48 6f 73 74 3a 20'],
  ['ts', '50 4f 53 54 20 2f 65 63 6f 20 48 54 54 50 2f 31 2e 31 0d 0a'],
]

const CURVA = 'cubic-bezier(.16,1,.3,1)'
const VELOZ = 5

function VozBoton({ t, voz, alPulsar }) {
  const texto = voz.sonando ? t.vozSilenciar : voz.activa ? t.vozCon : t.vozSin
  const rotulo = voz.sonando ? t.aVozOff : t.aVozOn
  return (
    <button type="button" className={voz.sonando ? 'voz sonando' : 'voz'} aria-label={rotulo} title={rotulo}
            aria-pressed={voz.sonando}
            onClick={(e) => { e.stopPropagation(); (alPulsar || voz.alternar)() }}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M2 6h3l4-3v10L5 10H2z" fill="currentColor" />
        {voz.activa
          ? <path d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13.5 3.5a6.3 6.3 0 0 1 0 9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          : <path d="M11 6l4 4M15 6l-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />}
      </svg>
      <span>{texto}</span>
    </button>
  )
}

function Escena({ t, alSalir, voz, alReiniciar }) {
  const bytes = useRef([])
  const caras = useRef([])
  const filo = useRef(null)
  const esquirla = useRef(null)
  const anillo = useRef(null)
  const letras = useRef(null)
  const centro = useRef(null)
  const animes = useRef([])
  const [n, setN] = useState(0)
  const largo = t.lema.length
  const fuera = useRef(false)
  const veloz = useRef(false)
  const [rapido, setRapido] = useState(false)

  const salir = useCallback(() => {
    if (fuera.current) return
    fuera.current = true
    const a = centro.current.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px) scale(.92)' }],
      { duration: 420, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' })
    if (veloz.current) a.updatePlaybackRate(VELOZ)
    animes.current.push(a)
    a.onfinish = alSalir
  }, [alSalir])

  const saltar = useCallback(() => {
    pararVoz()
    if (veloz.current) { alSalir(); return }
    veloz.current = true
    setRapido(true)
    animes.current.forEach((a) => a.updatePlaybackRate(VELOZ))
  }, [alSalir])

  useEffect(() => {
    const lista = animes.current
    const dur = (el, kf, op) => {
      if (!el) return
      lista.push(el.animate(kf, { fill: 'both', easing: CURVA, ...op }))
    }
    bytes.current.forEach((d, i) => {
      const dir = i % 2 ? 1 : -1
      dur(d, [
        { opacity: 0, transform: `translateX(${dir * 60}vw)` },
        { opacity: .9, offset: .35 },
        { opacity: .9, transform: 'translateX(0)', offset: .7 },
        { opacity: 0, transform: 'translateX(0) scaleX(.2)' },
      ], { duration: 1500, delay: i * 80, easing: 'cubic-bezier(.5,0,.2,1)' })
    })
    const fs = caras.current
    fs.forEach((f, i) => {
      const ang = (i / fs.length) * Math.PI * 2 + .6
      const r = 70 + (i % 3) * 25
      dur(f, [
        { opacity: 0, transform: `translate(${Math.cos(ang) * r}px,${Math.sin(ang) * r}px) rotate(${(i % 2 ? 1 : -1) * (40 + i * 9)}deg) scale(.4)` },
        { opacity: 1, transform: 'none' },
      ], { duration: 900, delay: 520 + i * 55 })
    })
    dur(filo.current, [{ strokeDashoffset: '1' }, { strokeDashoffset: '0' }], { duration: 600, delay: 1250, easing: 'ease-out' })
    dur(esquirla.current, [
      { opacity: 0, transform: 'translate(-40px,40px) scale(.3) rotate(-30deg)' },
      { opacity: 1, transform: 'none' },
    ], { duration: 650, delay: 1400, easing: 'cubic-bezier(.34,1.56,.64,1)' })
    dur(anillo.current, [
      { opacity: 0, width: '10px', height: '10px', margin: '-5px' },
      { opacity: .9, width: '30px', height: '30px', margin: '-15px', offset: .08 },
      { opacity: 0, width: '460px', height: '460px', margin: '-230px' },
    ], { duration: 900, delay: 1650, easing: 'cubic-bezier(.2,.6,.2,1)' })
    dur(letras.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 1650 })
    return () => lista.forEach((a) => a.cancel())
  }, [])

  useEffect(() => {
    if (n >= largo) {
      const fin = setTimeout(salir, rapido ? 130 : 650)
      return () => clearTimeout(fin)
    }
    const espera = n === 0 ? (rapido ? 300 : 1800) : 18
    const paso = setTimeout(() => setN((v) => Math.min(v + (rapido ? VELOZ : 1), largo)), espera)
    return () => clearTimeout(paso)
  }, [n, largo, salir, rapido])

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Tab' || e.target.closest?.('.voz')) return
      e.preventDefault()
      saltar()
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [saltar])

  return (
    <div className="intro-escena" onClick={saltar}>
      <div className="bytes" aria-hidden="true">
        {BYTES.map(([l, b], i) => (
          <div key={l} style={{ '--c': `var(--${l})` }} ref={(el) => { bytes.current[i] = el }}>{b}</div>
        ))}
      </div>
      <span className="anillo" ref={anillo} aria-hidden="true" />
      <div className="intro-centro" ref={centro}>
        <svg className="e-iso" viewBox="0 0 100 100" aria-hidden="true">
          <Caras clase="f" refs={caras} />
          <polyline ref={filo} points="20,17 64,5 62,27 74,57" fill="none" stroke="#22d3ee" strokeWidth=".9"
                    pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
          <g className="esquirla" ref={esquirla}>
            <polygon points="7,64 27,59 33,81 15,95" fill="#22d3ee" />
            <polygon points="7,64 27,59 21,79" fill="#7ae8f7" />
          </g>
          <Letras ref={letras} opacity="0" />
        </svg>
        <p className="e-lema" aria-live="polite">{t.lema.slice(0, n)}</p>
      </div>
      <div className="saltar">
        <VozBoton t={t} voz={voz} alPulsar={voz.sonando ? voz.alternar : alReiniciar} />
        <span>{t.saltar}</span>
      </div>
    </div>
  )
}

function Opcion({ n, titulo, detalle, logo, elegido, alElegir, primero, color }) {
  return (
    <li>
      <button type="button" className={elegido ? 'op elegido' : 'op'} onClick={alElegir} ref={primero}
              style={color ? { '--c': `var(--${color})` } : undefined}>
        <span className="n">{n}</span>
        <span className="t">
          {logo && <span className="teja"><Logo k={logo} /></span>}
          {titulo}
        </span>
        <span className="d">{detalle}</span>
        <span className="fl" aria-hidden="true">→</span>
      </button>
    </li>
  )
}

function Pregunta({ t, idioma, otro, pareja, caso, alEntrar, voz }) {
  const [paso, setPaso] = useState(1)
  const [elegido, setElegido] = useState(null)
  const primero = useRef(null)
  const casos = Object.keys(CASOS)
  const lenguajes = Object.keys(LEN)

  useEffect(() => { primero.current?.focus({ preventScroll: true }) }, [paso])

  const elegirCaso = useCallback((k) => { setElegido(k); setPaso(2) }, [])
  const elegirLen = useCallback((l) => alEntrar(elegido || caso, l), [alEntrar, elegido, caso])

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') { alEntrar(null, null); return }
      const n = parseInt(e.key, 10)
      if (paso === 1 && n >= 1 && n <= casos.length) elegirCaso(casos[n - 1])
      else if (paso === 2 && n >= 1 && n <= lenguajes.length) elegirLen(lenguajes[n - 1])
      else if (paso === 2 && e.key === 'Backspace') setPaso(1)
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [paso, casos, lenguajes, elegirCaso, elegirLen, alEntrar])

  return (
    <div className="pregunta">
      <div className="p-cab">
        <span className="marca"><Iso /><span><b>Ce</b>ro</span></span>
        <VozBoton t={t} voz={voz} />
        <Link className="btn-c" to={pareja} aria-label={t.aIdioma} hrefLang={otro.toLowerCase()}>{otro}</Link>
        <Tema className="btn-c" />
      </div>
      <div className="p-cuerpo">
        {paso === 1 ? (
          <div className="paso">
            <div className="p-meta">
              <span>1 / 2</span><span className="trazo" style={{ '--p': .5 }}><i /></span><span>{t.p1meta}</span>
            </div>
            <h2 id="q-titulo">{t.p1}</h2>
            <ol className="ops">
              {casos.map((k, i) => (
                <Opcion key={k} n={CASOS[k].n} titulo={CASOS[k].t[idioma]} detalle={CASOS[k].d[idioma]}
                        elegido={k === elegido} primero={i === 0 ? primero : undefined}
                        alElegir={() => elegirCaso(k)} />
              ))}
            </ol>
          </div>
        ) : (
          <div className="paso">
            <div className="p-meta">
              <span>2 / 2</span><span className="trazo" style={{ '--p': 1 }}><i /></span><span>{t.p2meta}</span>
              <button type="button" onClick={() => setPaso(1)}>{t.atras}</button>
            </div>
            <h2 id="q-titulo">{t.p2}</h2>
            <ol className="ops">
              {lenguajes.map((k, i) => (
                <Opcion key={k} n={`0${i + 1}`} titulo={LEN[k].nom} detalle={estadoDe(LEN[k], t)} logo={k} color={k}
                        primero={i === 0 ? primero : undefined} alElegir={() => elegirLen(k)} />
              ))}
            </ol>
          </div>
        )}
      </div>
      <div className="p-pie">
        <span>{t.atajos}</span>
        <button type="button" className="enl" onClick={() => alEntrar(null, null)}>{t.sinElegir}</button>
      </div>
    </div>
  )
}

export default function Entrada({ modo, t, idioma, otro, pareja, caso, alElegir, alCerrar }) {
  const [fase, setFase] = useState(() => (modo === 'intro' && !quieto() ? 'intro' : 'pregunta'))
  const [sale, setSale] = useState(false)
  const cerrado = useRef(false)
  const [vuelta, setVuelta] = useState(0)
  const voz = useVoz(idioma)
  const reiniciar = useCallback(() => {
    setVuelta((v) => v + 1)
    voz.reproducir()
  }, [voz])

  const cerrar = useCallback(() => {
    if (cerrado.current) return
    cerrado.current = true
    alCerrar()
  }, [alCerrar])

  const entrar = useCallback((c, l) => {
    if (sale) return
    alElegir(c, l)
    if (quieto()) { cerrar(); return }
    setSale(true)
    setTimeout(cerrar, 1100)
  }, [sale, alElegir, cerrar])

  const alAcabar = (e) => { if (e.target === e.currentTarget && sale) cerrar() }

  return (
    <div className={sale ? 'entrada sale' : 'entrada'} role="dialog" aria-modal="true"
         aria-labelledby={fase === 'pregunta' ? 'q-titulo' : undefined}
         aria-label={fase === 'pregunta' ? undefined : t.lema} onAnimationEnd={alAcabar}>
      {fase === 'intro'
        ? <Escena key={vuelta} t={t} voz={voz} alReiniciar={reiniciar} alSalir={() => setFase('pregunta')} />
        : <Pregunta t={t} idioma={idioma} otro={otro} pareja={pareja} caso={caso} alEntrar={entrar} voz={voz} />}
    </div>
  )
}
