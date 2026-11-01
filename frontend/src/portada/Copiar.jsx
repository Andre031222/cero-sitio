import { useEffect, useRef, useState } from 'react'

export default function Copiar({ t, texto }) {
  const [hecho, setHecho] = useState(false)
  const plazo = useRef(0)

  useEffect(() => () => clearTimeout(plazo.current), [])

  const copiar = () => {
    const listo = () => {
      setHecho(true)
      clearTimeout(plazo.current)
      plazo.current = setTimeout(() => setHecho(false), 1400)
    }
    try {
      navigator.clipboard.writeText(texto).then(listo, listo)
    } catch {
      listo()
    }
  }

  return (
    <button type="button" className="copiar" onClick={copiar} aria-live="polite">
      {hecho ? t.copiado : t.copiar}
    </button>
  )
}
