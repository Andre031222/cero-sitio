import { useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
import { idiomaDe } from './idioma.js'
import { transicionCuadros } from './cuadros.js'

const CLAVE = 'cero.tema'
const AVISO = 'cero:tema'

const ROTULOS = {
  es: { claro: 'Cambiar a tema claro', oscuro: 'Cambiar a tema oscuro' },
  en: { claro: 'Switch to light theme', oscuro: 'Switch to dark theme' },
}

const consulta = () => window.matchMedia('(prefers-color-scheme: dark)')

function oscuroAhora() {
  const puesto = document.documentElement.getAttribute('data-tema')
  if (puesto) return puesto === 'oscuro'
  return consulta().matches
}

function suscribir(avisar) {
  const sistema = consulta()
  window.addEventListener(AVISO, avisar)
  sistema.addEventListener('change', avisar)
  return () => {
    window.removeEventListener(AVISO, avisar)
    sistema.removeEventListener('change', avisar)
  }
}

let relojTema = 0

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-tema', tema)
  window.dispatchEvent(new Event(AVISO))
  try {
    localStorage.setItem(CLAVE, tema)
  } catch {
  }
}

function cambiar() {
  const tema = oscuroAhora() ? 'claro' : 'oscuro'
  const color = tema === 'oscuro' ? '#050505' : '#ffffff'
  transicionCuadros(color, () => aplicarTema(tema))
}

export default function Tema({ className = 'tema', children }) {
  const { pathname } = useLocation()
  const r = ROTULOS[idiomaDe(pathname)]
  const oscuro = useSyncExternalStore(suscribir, oscuroAhora, () => true)
  const rotulo = oscuro ? r.claro : r.oscuro

  return (
    <button type="button" className={className} onClick={cambiar}
            aria-label={children ? undefined : rotulo} title={rotulo}>
      {children || (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 1.5a6.5 6.5 0 0 0 0 13z" fill="currentColor" />
        </svg>
      )}
    </button>
  )
}
