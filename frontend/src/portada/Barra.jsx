import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Tema from '../Tema.jsx'
import Iso from './Iso.jsx'
import { irA } from './mover.js'

const SECCIONES = [['contrato', 'nContrato'], ['juez', 'nJuez'], ['seguridad', 'nSeg'], ['casos', 'nCasos'], ['peso', 'nPeso']]

export default function Barra({ t, raiz, pareja, otro, eleccion, alPreguntar, inerte }) {
  const [abierto, setAbierto] = useState(false)
  const [borde, setBorde] = useState(false)

  useEffect(() => {
    const mirar = () => setBorde(window.scrollY > 8)
    mirar()
    window.addEventListener('scroll', mirar, { passive: true })
    return () => window.removeEventListener('scroll', mirar)
  }, [])

  useEffect(() => {
    if (!abierto) return
    const raizDoc = document.documentElement
    raizDoc.classList.add('bloqueo')
    const ancho = () => { if (window.innerWidth > 900) setAbierto(false) }
    const tecla = (e) => { if (e.key === 'Escape') setAbierto(false) }
    window.addEventListener('resize', ancho)
    document.addEventListener('keydown', tecla)
    return () => {
      raizDoc.classList.remove('bloqueo')
      window.removeEventListener('resize', ancho)
      document.removeEventListener('keydown', tecla)
    }
  }, [abierto])

  const ir = (id) => { setAbierto(false); irA(id) }
  const docs = `${raiz}/guia`

  return (
    <div className={abierto ? 'cabecera menu-abierto' : 'cabecera'} inert={inerte}>
      <nav className={borde ? 'barra borde' : 'barra'} aria-label={t.aNav}>
        <div className="w">
          <button type="button" className="marca" onClick={() => ir('arriba')} aria-label="Cero">
            <Iso /><span><b>Ce</b>ro</span>
          </button>
          <div className="enlaces">
            {SECCIONES.map(([id, k]) => (
              <button type="button" key={id} onClick={() => ir(id)}>{t[k]}</button>
            ))}
            <Link to={docs}>{t.nDocs}</Link>
          </div>
          <div className="mandos">
            <button type="button" className="eleccion" onClick={alPreguntar} aria-label={`${t.aEleccion}: ${eleccion}`}>
              <i /><span>{eleccion}</span><span className="cam">{t.cambiar}</span>
            </button>
            <Link className="btn-c" to={pareja} aria-label={t.aIdioma} hrefLang={otro.toLowerCase()}>{otro}</Link>
            <Tema className="btn-c" />
            <button type="button" className="hamb" aria-label={t.aMenu} aria-expanded={abierto} aria-controls="menu-portada"
                    onClick={() => setAbierto((v) => !v)}>
              <span /><span />
            </button>
          </div>
        </div>
      </nav>
      <div className="menu" id="menu-portada" inert={!abierto}>
        {SECCIONES.map(([id, k], i) => (
          <button type="button" className="g" key={id} onClick={() => ir(id)}>
            <span>{t[k]}</span><small>0{i + 1}</small>
          </button>
        ))}
        <Link className="g" to={docs}><span>{t.nDocs}</span><small aria-hidden="true">↗</small></Link>
        <div className="pie-m">
          <Link className="btn-c" to={pareja} aria-label={t.aIdioma} hrefLang={otro.toLowerCase()}>{otro}</Link>
          <Tema className="btn-c">{t.tema}</Tema>
        </div>
      </div>
    </div>
  )
}
