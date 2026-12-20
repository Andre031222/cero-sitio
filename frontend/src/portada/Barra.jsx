import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Tema from '../Tema.jsx'
import Iso from './Iso.jsx'
import { transicionCuadros } from '../cuadros.js'


const NINGUNA = []

function usePosicion(secciones) {
  const [donde, setDonde] = useState({ activa: null, p: 0, borde: false })
  useEffect(() => {
    let marco = 0
    const mirar = () => {
      marco = 0
      const largo = document.documentElement.scrollHeight - window.innerHeight
      const linea = window.innerHeight * .4
      const activa = secciones.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= linea)
        .sort((a, b) => document.getElementById(b).offsetTop - document.getElementById(a).offsetTop)[0] ?? null
      setDonde({ activa, p: largo > 0 ? Math.min(window.scrollY / largo, 1) : 0, borde: window.scrollY > 8 })
    }
    const pedir = () => { marco ||= requestAnimationFrame(mirar) }
    mirar()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      cancelAnimationFrame(marco)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
    }
  }, [secciones])
  return donde
}

export default function Barra({ t, pareja, otro, destinos, secciones = NINGUNA, aqui, alInicio, inerte, children }) {
  const [abierto, setAbierto] = useState(false)
  const { activa, p, borde } = usePosicion(secciones)
  const puesta = aqui ?? activa
  const navegar = useNavigate()
  const subirArriba = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const irInicio = () => {
    if (alInicio) alInicio()
    subirArriba()
  }
  const cambiarIdioma = (e) => {
    e.preventDefault()
    const oscuro = document.documentElement.getAttribute('data-tema') !== 'claro'
    transicionCuadros(oscuro ? '#0c0c0e' : '#f7f7f5', () => navegar(pareja), 'arriba-izq')
  }

  useEffect(() => {
    if (!abierto) return
    const raizDoc = document.documentElement
    raizDoc.classList.add('bloqueo')
    const ancho = () => { if (window.innerWidth > 1080) setAbierto(false) }
    const tecla = (e) => { if (e.key === 'Escape') setAbierto(false) }
    window.addEventListener('resize', ancho)
    document.addEventListener('keydown', tecla)
    return () => {
      raizDoc.classList.remove('bloqueo')
      window.removeEventListener('resize', ancho)
      document.removeEventListener('keydown', tecla)
    }
  }, [abierto])

  const cerrarY = (accion) => () => { setAbierto(false); if (accion) requestAnimationFrame(accion) }
  const enlace = ({ id, texto, a, alIr }, extra) => {
    const on = puesta === id
    const props = { ...extra, className: [extra?.className, on && 'aqui'].filter(Boolean).join(' ') || undefined, onClick: cerrarY(alIr) }
    return a
      ? <Link key={id} {...props} to={a} aria-current={on ? 'page' : undefined}><span>{texto}</span></Link>
      : <button key={id} {...props} type="button" aria-current={on || undefined}><span>{texto}</span></button>
  }

  return (
    <div className={abierto ? 'cabecera menu-abierto' : 'cabecera'} inert={inerte}>
      <nav className={borde ? 'barra borde' : 'barra'} aria-label={t.aNav}>
        <div className="w">
          <button type="button" className="marca" onClick={cerrarY(irInicio)} aria-label="Cero">
            <Iso /><span><b>Ce</b>ro</span>
          </button>
          <div className="enlaces">{destinos.map((d) => enlace(d))}</div>
          <div className="mandos">
            {children}
            <Link className="btn-c" to={pareja} onClick={cambiarIdioma} aria-label={t.aIdioma} hrefLang={otro.toLowerCase()}>{otro}</Link>
            <Tema className="btn-c" />
            <button type="button" className="hamb" aria-label={t.aMenu} aria-expanded={abierto} aria-controls="menu-cero"
                    onClick={() => setAbierto((v) => !v)}>
              <span /><span />
            </button>
          </div>
        </div>
        <div className="avance" style={{ '--p': p }} aria-hidden="true" />
      </nav>
      <div className="menu" id="menu-cero" inert={!abierto}>
        {destinos.map((d, i) => enlace(d, { className: 'g', style: { '--i': i } }))}
        <div className="pie-m">
          <Link className="btn-c" to={pareja} onClick={cambiarIdioma} aria-label={t.aIdioma} hrefLang={otro.toLowerCase()}>{otro}</Link>
          <Tema className="btn-c">{t.tema}</Tema>
        </div>
      </div>
      <button type="button" className={p > 0.08 ? 'subir visible' : 'subir'} onClick={subirArriba}
              aria-label="Inicio" title="Inicio">
        ↑
      </button>
    </div>
  )
}
