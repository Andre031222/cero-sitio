import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Barra from './portada/Barra.jsx'
import Pie from './Pie.jsx'
import { idiomaDe, parejaDe, TEXTOS, raizDe } from './idioma.js'
import './marco.css'

const subirDelTodo = () => {
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' })
}

export default function Marco({ children }) {
  const { pathname } = useLocation()
  const idioma = idiomaDe(pathname)
  const t = TEXTOS[idioma]
  const raiz = raizDe(idioma)
  const pareja = parejaDe(pathname)
  const enPortada = pathname === '/' || pathname === '/en'
  const navegar = useNavigate()

  useEffect(() => {
    document.documentElement.lang = t.lang
    const base = 'https://cero.ginit.dev'
    const rutaEs = idioma === 'es' ? pathname : pareja
    const rutaEn = idioma === 'en' ? pathname : pareja
    const puestos = [['es', rutaEs], ['en', rutaEn], ['x-default', rutaEs]]
    document.querySelectorAll('link[rel="alternate"][data-i18n]').forEach((e) => e.remove())
    for (const [lang, ruta] of puestos) {
      const l = document.createElement('link')
      l.rel = 'alternate'; l.hreflang = lang; l.href = base + ruta
      l.dataset.i18n = '1'
      document.head.appendChild(l)
    }
  }, [pathname, idioma, pareja, t.lang])

  const destinos = t.menu.map(([sufijo, texto]) => {
    const a = `${raiz}${sufijo}` || '/'
    return { id: a, texto, a, alIr: pathname === a ? subirDelTodo : undefined }
  })

  return (
    <>
      {!enPortada && (
        <div className="portada interior">
          <Barra t={t.portada} pareja={pareja} otro={t.otroCodigo} destinos={destinos} aqui={pathname} alInicio={() => navegar(raiz || '/')} />
        </div>
      )}

      {enPortada ? children : <main className="marco">{children}</main>}

      <Pie t={t.portada} idioma={idioma} raiz={raiz} enPortada={enPortada} />
    </>
  )
}
