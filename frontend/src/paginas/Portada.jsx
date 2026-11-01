import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import useRevelar from '../revelar.js'
import { idiomaDe, parejaDe, raizDe, TEXTOS } from '../idioma.js'
import Entrada from '../portada/Entrada.jsx'
import Barra from '../portada/Barra.jsx'
import Heroe from '../portada/Heroe.jsx'
import { Casos, Contrato, Declara, Final, Juez, Peso, Seguridad } from '../portada/Secciones.jsx'
import { CASOS, LEN, tr } from '../portada/datos.js'
import { guardar, irA, leer } from '../portada/mover.js'
import '../portada.css'

const CLAVE = 'cero.portada'
let primeraCarga = true
const rutaInicial = window.location.pathname

function inicial(estado) {
  const v = leer(CLAVE) || {}
  const caso = CASOS[v.caso] ? v.caso : 'api'
  const len = LEN[estado?.len] ? estado.len : LEN[v.len] ? v.len : 'java'
  const visto = v.visto || Boolean(estado?.ir)
  return { caso, len, idioma: v.idioma, entrada: visto ? null : 'intro' }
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
  const [conVoz, setConVoz] = useState(false)
  const navegar = useNavigate()

  useEffect(() => {
    const venia = primeraCarga
    primeraCarga = false
    if (venia && pathname === rutaInicial && arranque.entrada === null && (arranque.idioma === 'es' || arranque.idioma === 'en') && arranque.idioma !== idioma) {
      navegar(arranque.idioma === 'en' ? '/en' : '/', { replace: true })
    }
  }, [arranque, idioma, navegar, pathname])

  useRevelar(pathname)

  useEffect(() => { document.title = t.titulo }, [t.titulo])

  useEffect(() => {
    guardar(CLAVE, { caso, len, idioma, visto: true })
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

  const verIntro = useCallback(() => {
    setConVoz(true)
    setEntrada('intro')
  }, [])

  const eleccion = `${tr(CASOS[caso].nav, idioma)} · ${LEN[len].nom}`

  return (
    <div className={listo ? 'portada listo' : 'portada'} style={{ '--lc': `var(--${len})` }}>
      {entrada && (
        <Entrada modo={entrada} t={t} idioma={idioma} otro={textos.otroCodigo} pareja={pareja}
                 caso={caso} alElegir={elegir} alCerrar={cerrar} conVoz={conVoz} key={entrada} />
      )}
      <Barra t={t} raiz={raiz} pareja={pareja} otro={textos.otroCodigo} eleccion={eleccion}
             alPreguntar={() => setEntrada('pregunta')} inerte={Boolean(entrada)} />
      <main id="arriba" inert={Boolean(entrada)}>
        <Heroe t={t} idioma={idioma} caso={caso} len={len} listo={listo} alLen={setLen}
               alPreguntar={() => setEntrada('pregunta')} alVerIntro={verIntro} />
        <Declara t={t} />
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
