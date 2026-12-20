import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Tema from '../Tema.jsx'
import Iso from './Iso.jsx'
import Logo from './Logo.jsx'
import Red from './Red.jsx'
import { Altavoz, Frase } from './Coro.jsx'
import { Codigo } from './Codigo.jsx'
import { CASOS, DEMO, LEN, loTiene, tr } from './datos.js'
import useCoro, { callar, decir } from './coro.js'
import { estadoDe } from './estado.js'

function Cable({ caso, idioma }) {
  const d = DEMO[caso]
  return (
    <div className="cable" key={caso}>
      <div className="cable-cab">{d.tit}</div>
      {d.l.slice(0, 6).map(([dir, tx, c], i) => (
        <div className="cable-ln" key={i} style={{ '--i': i }}><span>{dir}</span><span className={c || undefined}>{tr(tx, idioma)}</span></div>
      ))}
    </div>
  )
}

function FichaCaso({ caso, t, idioma, alSeguir }) {
  const c = CASOS[caso]
  const faltan = Object.keys(LEN).filter((l) => !loTiene(caso, l))
  return (
    <div className="ficha-q" key={caso}>
      <p className="ficha-que">{c.que[idioma]}</p>
      <div className="ficha-dos">
        <div><h3>{t.qSirve}</h3><ul>{c.sirve[idioma].map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h3>{t.qTrae}</h3><ul className="si">{c.trae[idioma].map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <Cable caso={caso} idioma={idioma} />
      <div className="ficha-len">
        <h3>{t.qEn}</h3>
        <span className="logos">
          {Object.keys(LEN).map((l) => (
            <span key={l} className={loTiene(caso, l) ? undefined : 'no'} title={loTiene(caso, l) ? LEN[l].nom : `${LEN[l].nom}: ${t.qNo}`}><Logo k={l} /></span>
          ))}
        </span>
        <small>{faltan.length ? t.qAlgunos : t.qTodos}</small>
      </div>
      <button type="button" className="btn seguir" onClick={alSeguir}>{t.qSeguir} {c.corto[idioma]} <span className="fl" aria-hidden="true">→</span></button>
    </div>
  )
}

function FichaLen({ len, caso, t, idioma, alSeguir }) {
  const L = LEN[len]
  const { quien } = useCoro()
  const suena = quien === len
  return (
    <div className="ficha-q" key={len}>
      <div className="ficha-voz">
        <button type="button" className={suena ? 'oir sonando' : 'oir'} onClick={() => (suena ? callar() : decir(idioma, len))}
                aria-label={`${suena ? t.coCalla : t.coOye} ${L.nom}`}><Altavoz suena={suena} /></button>
        <Frase idioma={idioma} quien={len} suena={suena} />
      </div>
      <div className="ficha-cod">
        <div className="cable-cab"><span>{L.arch}</span><span>{estadoDe(L, t)}</span></div>
        <Codigo len={len} />
      </div>
      {!loTiene(caso, len) && <p className="ficha-ojo">{t.qOjo.replace('{l}', L.nom).replace('{c}', CASOS[caso].corto[idioma])}</p>}
      <button type="button" className="btn seguir" onClick={alSeguir}>{t.qEntrar} {L.nom} <span className="fl" aria-hidden="true">→</span></button>
    </div>
  )
}

const ANGOSTA = '(max-width: 960px), (max-width: 1400px) and (orientation: portrait)'

function useAngosta() {
  const [si, setSi] = useState(() => window.matchMedia(ANGOSTA).matches)
  useEffect(() => {
    const m = window.matchMedia(ANGOSTA)
    const f = () => setSi(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return si
}

export default function Pregunta({ t, idioma, otro, pareja, inicio, alEntrar, VozBoton, voz }) {
  const [paso, setPaso] = useState(1)
  const [caso, setCaso] = useState(inicio.caso)
  const [len, setLen] = useState(inicio.len)
  const angosta = useAngosta()
  const lista = useRef(null)
  const caja = useRef(null)
  const uno = paso === 1
  const claves = Object.keys(uno ? CASOS : LEN)
  const puesta = uno ? caso : len

  const seguir = useCallback(() => {
    callar()
    if (paso === 1) setPaso(2)
    else alEntrar(caso, len)
  }, [paso, caso, len, alEntrar])

  const elegir = useCallback((k) => {
    if (paso === 1) setCaso(k)
    else { callar(); setLen(k) }
  }, [paso])

  useEffect(() => {
    lista.current?.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true })
    caja.current?.closest('.entrada')?.scrollTo({ top: 0 })
  }, [paso])

  useEffect(() => callar, [])

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') { alEntrar(null, null); return }
      const n = parseInt(e.key, 10)
      const ir = (i) => { elegir(claves[i]); lista.current?.querySelectorAll('[role="radio"]')[i]?.focus() }
      if (n >= 1 && n <= claves.length) ir(n - 1)
      else if (e.key === 'Backspace' && paso === 2) { callar(); setPaso(1) }
      else if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
        e.preventDefault()
        ir((claves.indexOf(puesta) + (e.key === 'ArrowDown' ? 1 : claves.length - 1)) % claves.length)
      }
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [claves, puesta, paso, elegir, alEntrar])

  const ficha = uno
    ? <FichaCaso caso={caso} t={t} idioma={idioma} alSeguir={seguir} />
    : <FichaLen len={len} caso={caso} t={t} idioma={idioma} alSeguir={seguir} />

  return (
    <div className="pregunta" ref={caja}>
      <Red />
      <div className="p-cab">
        <span className="marca"><Iso /><span><b>Ce</b>ro</span></span>
        <VozBoton t={t} voz={voz} />
        <Link className="btn-c" to={pareja} aria-label={t.aIdioma} hrefLang={otro.toLowerCase()}>{otro}</Link>
        <Tema className="btn-c" />
      </div>
      <div className="q-cuerpo">
        <div className="q-izq">
          <div className="p-meta">
            <span>{paso} / 2</span><span className="trazo" style={{ '--p': paso / 2 }}><i /></span><span>{uno ? t.p1meta : t.p2meta}</span>
            {!uno && <button type="button" onClick={() => { callar(); setPaso(1) }}>{t.atras}</button>}
          </div>
          <h2 id="q-titulo">{uno ? t.p1 : t.p2}</h2>
          <p className="q-guia">{uno ? t.p1g : t.p2g}</p>
          <ul className="q-ops" role="radiogroup" aria-labelledby="q-titulo" ref={lista} key={paso}>
            {claves.map((k, i) => {
              const on = k === puesta
              const falta = !uno && !loTiene(caso, k)
              return (
                <li key={k} className={on ? 'on' : undefined} style={{ '--i': i }} role="none">
                  <button type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => (on && !angosta ? seguir() : elegir(k))}>
                    {uno ? <span className="n">{i + 1}</span> : <span className="teja"><Logo k={k} /></span>}
                    <span className="t">{uno ? CASOS[k].t[idioma] : LEN[k].nom}</span>
                    <span className="d">{uno ? CASOS[k].d[idioma] : falta ? t.qNo : estadoDe(LEN[k], t)}</span>
                  </button>
                  {on && angosta && ficha}
                </li>
              )
            })}
          </ul>
        </div>
        {!angosta && <aside className="q-der" aria-live="polite">{ficha}</aside>}
      </div>
      <div className="p-pie">
        <span className="atajos">{t.atajos}</span>
        <button type="button" className="enl" onClick={() => alEntrar(null, null)}>{t.sinElegir}</button>
      </div>
    </div>
  )
}
