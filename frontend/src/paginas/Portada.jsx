import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import useRevelar from '../revelar.js'
import { idiomaDe, parejaDe, raizDe, TEXTOS } from '../idioma.js'
import Entrada from '../portada/Entrada.jsx'
import Coro from '../portada/Coro.jsx'
import Barra from '../portada/Barra.jsx'
import Heroe from '../portada/Heroe.jsx'
import { Casos, Contrato, Declara, Final, Juez, Peso, Seguridad } from '../portada/Secciones.jsx'
import { CASOS, LEN, tr } from '../portada/datos.js'
import { guardar, irA, leer } from '../portada/mover.js'
import '../portada.css'

const CLAVE = 'cero.portada'
const ROTULOS = [['voces', 'nVoces'], ['contrato', 'nContrato'], ['juez', 'nJuez'], ['seguridad', 'nSeg'], ['casos', 'nCasos'], ['peso', 'nPeso']]
const SECCIONES = ROTULOS.map(([id]) => id)
let primeraCarga = true
const rutaInicial = window.location.pathname

function inicial(estado) {
  const v = leer(CLAVE) || {}
  const caso = CASOS[v.caso] ? v.caso : 'api'
  const len = LEN[estado?.len] ? estado.len : LEN[v.len] ? v.len : 'java'
  return { caso, len, idioma: v.idioma, entrada: estado?.ir ? null : 'intro' }
}

export default function Portada() {
  const { pathname, state, key } = useLocation()
  const idioma = idiomaDe(pathname)
  const textos = TEXTOS[idioma]
  const t = textos.portada
  const raiz = raizDe(idioma)
  const pareja = parejaDe(pathname)
  const [arranque] = useState(() => inicial(state))
  const [caso, setCaso] = useState(arranque.caso)
  const [len, setLen] = useState(arranque.len)
  const [entrada, setEntrada] = useState(arranque.entrada)
  const [listo, setListo] = useState(arranque.entrada === null)
  const navegar = useNavigate()

  useEffect(() => {
    const venia = primeraCarga
    primeraCarga = false
    if (venia && pathname === rutaInicial && (arranque.idioma === 'es' || arranque.idioma === 'en') && arranque.idioma !== idioma) {
      navegar(arranque.idioma === 'en' ? '/en' : '/', { replace: true })
    }
  }, [arranque, idioma, navegar, pathname])

  useRevelar(pathname)

  useEffect(() => { document.title = t.titulo }, [t.titulo])

  useEffect(() => {
    guardar(CLAVE, { caso, len, idioma })
  }, [caso, len, idioma])

  useLayoutEffect(() => {
    if (!entrada) return
    const raizDoc = document.documentElement
    raizDoc.classList.add('bloqueo')
    return () => raizDoc.classList.remove('bloqueo')
  }, [entrada])

  useEffect(() => {
    if (!state?.ir) return
    if (LEN[state.len]) setLen(state.len)
    const marco = requestAnimationFrame(() => irA(state.ir))
    return () => cancelAnimationFrame(marco)
  }, [key, state])

  const elegir = useCallback((c, l) => {
    if (c) setCaso(c)
    if (l) setLen(l)
  }, [])

  const cerrar = useCallback(() => {
    setEntrada(null)
    setListo(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const destinos = [
    { id: 'inicio', texto: idioma === 'en' ? 'Home' : 'Inicio', a: raiz || '/', alIr: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    ...ROTULOS.map(([id, k]) => ({ id, texto: t[k], alIr: () => irA(id) })),
    { id: 'guia', texto: t.nDocs, a: `${raiz}/guia` },
    { id: 'descargas', texto: t.fDesc, a: `${raiz}/descargas` },
  ]
  const eleccion = `${tr(CASOS[caso].nav, idioma)} · ${LEN[len].nom}`

  return (
    <div className={listo ? 'portada listo' : 'portada'} style={{ '--lc': `var(--${len})` }}>
      {entrada && (
        <Entrada modo={entrada} t={t} idioma={idioma} otro={textos.otroCodigo} pareja={pareja}
                 inicio={{ caso, len }} alElegir={elegir} alCerrar={cerrar} key={entrada} />
      )}
      <Barra t={t} pareja={pareja} otro={textos.otroCodigo} destinos={destinos} secciones={SECCIONES} alInicio={() => irA('arriba')} inerte={Boolean(entrada)}>
        <button type="button" className="eleccion" onClick={() => setEntrada('pregunta')} aria-label={`${t.aEleccion}: ${eleccion}`}>
          <i /><span>{eleccion}</span><span className="cam">{t.cambiar}</span>
        </button>
      </Barra>
      <main id="arriba" inert={Boolean(entrada)}>
        <Heroe t={t} idioma={idioma} caso={caso} len={len} listo={listo} alLen={setLen}
               alPreguntar={() => setEntrada('pregunta')} />
        <Declara t={t} />
        <Coro t={t} idioma={idioma} len={len} alLen={setLen} />
        <Contrato t={t} idioma={idioma} />
        <Juez t={t} len={len} />
        <Seguridad t={t} />
        <Casos t={t} idioma={idioma} caso={caso} />
        <Peso t={t} len={len} />
        <Final t={t} raiz={raiz} len={len} />
      </main>
    </div>
  )
}
