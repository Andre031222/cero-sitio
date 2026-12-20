import { useEffect, useRef } from 'react'
import { quieto } from './mover.js'

const TONOS = ['ink', 'ink2', 'ink3', 'line', 'line2', 'ac']

export default function useLienzo(pintar, cuadros = 60) {
  const lienzo = useRef(null)
  const ultimo = useRef(pintar)
  ultimo.current = pintar

  useEffect(() => {
    const nodo = lienzo.current
    const g = nodo.getContext('2d')
    const e = { ancho: 0, alto: 0, t: 0, dt: 0, raton: null, tono: {} }
    let marco = 0, visible = true, antes = 0

    const tintar = () => {
      const css = getComputedStyle(nodo)
      e.tono = Object.fromEntries(TONOS.map((c) => [c, css.getPropertyValue(`--${c}`).trim()]))
    }
    const dibujar = () => {
      g.clearRect(0, 0, e.ancho, e.alto)
      g.globalAlpha = 1
      ultimo.current(g, e)
    }
    const medir = () => {
      const escala = Math.min(window.devicePixelRatio || 1, 2)
      e.ancho = nodo.offsetWidth; e.alto = nodo.offsetHeight
      nodo.width = e.ancho * escala; nodo.height = e.alto * escala
      g.setTransform(escala, 0, 0, escala, 0, 0)
      dibujar()
    }
    const paso = (ahora) => {
      marco = requestAnimationFrame(paso)
      if (ahora - antes < 1000 / cuadros - 4) return
      e.dt = Math.min((ahora - antes) / 1000, .05)
      e.t += e.dt
      antes = ahora
      dibujar()
    }
    const andar = () => {
      cancelAnimationFrame(marco)
      antes = performance.now()
      if (visible && !document.hidden && !quieto()) marco = requestAnimationFrame(paso)
    }
    const mover = (ev) => {
      const r = nodo.getBoundingClientRect()
      const x = ev.clientX - r.left, y = ev.clientY - r.top
      e.raton = x >= 0 && y >= 0 && x <= r.width && y <= r.height ? { x, y } : null
      if (quieto() && visible) dibujar()
    }
    tintar(); medir(); andar()
    const talla = new ResizeObserver(medir)
    talla.observe(nodo)
    const vista = new IntersectionObserver(([v]) => { visible = v.isIntersecting; andar() })
    vista.observe(nodo)
    const tema = new MutationObserver(() => { tintar(); dibujar() })
    tema.observe(document.documentElement, { attributeFilter: ['data-tema'] })
    window.addEventListener('pointermove', mover, { passive: true })
    document.addEventListener('visibilitychange', andar)
    return () => {
      cancelAnimationFrame(marco)
      talla.disconnect(); vista.disconnect(); tema.disconnect()
      window.removeEventListener('pointermove', mover)
      document.removeEventListener('visibilitychange', andar)
    }
  }, [cuadros])

  return lienzo
}
