import { useCallback, useEffect, useState } from 'react'
import { quieto } from './mover.js'

const CLAVE = 'cero.voz'
let audio = null
const oyentes = new Set()

const avisar = () => oyentes.forEach((f) => f())

function leerPreferencia() {
  try {
    const v = localStorage.getItem(CLAVE)
    if (v === 'si') return true
    if (v === 'no') return false
  } catch {
    return !quieto()
  }
  return !quieto()
}

function guardarPreferencia(si) {
  try {
    localStorage.setItem(CLAVE, si ? 'si' : 'no')
  } catch {
    return
  }
}

export function pararVoz() {
  if (!audio) return
  audio.pause()
  audio.removeAttribute('src')
  audio.load()
  avisar()
}

function sonar(idioma) {
  pararVoz()
  if (!audio) {
    audio = new Audio()
    audio.preload = 'none'
    audio.addEventListener('playing', avisar)
    audio.addEventListener('pause', avisar)
    audio.addEventListener('ended', avisar)
  }
  audio.src = `/voz/intro-${idioma}.mp3`
  audio.play().catch(avisar)
}

const sonandoAhora = () => Boolean(audio && audio.getAttribute('src') && !audio.paused && !audio.ended)

export default function useVoz(idioma) {
  const [activa, setActiva] = useState(leerPreferencia)
  const [sonando, setSonando] = useState(sonandoAhora)

  useEffect(() => {
    const f = () => setSonando(sonandoAhora())
    oyentes.add(f)
    return () => { oyentes.delete(f) }
  }, [])

  useEffect(() => pararVoz, [idioma])

  const reproducir = useCallback(() => {
    setActiva(true)
    guardarPreferencia(true)
    sonar(idioma)
  }, [idioma])

  const alternar = useCallback(() => {
    if (sonandoAhora()) {
      setActiva(false)
      guardarPreferencia(false)
      pararVoz()
      return
    }
    reproducir()
  }, [reproducir])

  return { activa, sonando, alternar, reproducir }
}
