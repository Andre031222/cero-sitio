import { useEffect, useRef, useState } from 'react'
import Iso from './Iso.jsx'
import Logo from './Logo.jsx'
import Copiar from './Copiar.jsx'
import { CASOS, LEN, NODOS, TERM, tr } from './datos.js'
import { estadoDe } from './estado.js'
import { irA, quieto } from './mover.js'
import useVector from './vector.js'

function resaltar(src, kw) {
  const out = []
  const re = /("(?:[^"\\]|\\.)*")|(\/\/.*|#(?!include).*$)|([A-Za-z_@][A-Za-z_0-9]*)|([\s\S])/gm
  let m
  while ((m = re.exec(src))) {
    if (m[1]) out.push(['s', m[1]])
    else if (m[2]) out.push(['c', m[2]])
    else if (m[3]) out.push([kw.includes(m[3]) || m[3][0] === '@' ? 'k' : '', m[3]])
    else out.push(['', m[4]])
  }
  return out
}

function Orbita({ t, idioma, caso, len, alLen }) {
  const vector = useVector()
  const sel = NODOS.find((n) => n.l === len)
  const estado = LEN[len].estado
  const ruta = CASOS[caso].ruta

  return (
    <div className="col-orb ent d2">
      <div className="orbita" role="group" aria-label={t.aOrbita}>
        <svg className="hilos" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="50" cy="50" r="34" />
          {NODOS.map((n) => (
            <line key={n.l} x1={n.x} y1={n.y} x2="50" y2="50"
                  className={[n.l === 'py' || n.l === 'php' ? 'tenue' : '', n.l === len ? 'on' : ''].join(' ').trim() || undefined} />
          ))}
        </svg>
        {NODOS.filter((n) => n.pk).map((n) => {
          const estilo = { '--x': `${n.x}%`, '--y': `${n.y}%`, '--c': `var(--${n.l})`, '--d': n.d }
          const on = n.l === len ? ' on' : ''
          return [
            <span key={`pk-${n.l}`} className={`pk${n.pk === 'tenue' ? ' tenue' : ''}${on}`} style={estilo} aria-hidden="true" />,
            n.pk === true && <span key={`ok-${n.l}`} className={`okv${on}`} style={estilo} aria-hidden="true">✓</span>,
          ]
        })}
        <span className={`pk etq${estado === 3 ? ' tenue' : ''}`} hidden={estado === 4} aria-hidden="true"
              style={{ '--x': `${sel.x}%`, '--y': `${sel.y}%`, '--c': `var(--${len})`, '--d': sel.pk ? sel.d : '0s' }}>
          {ruta}
        </span>
        <div className="centro-o">
          <span className="esq a" /><span className="esq b" /><span className="esq c" /><span className="esq d" />
          <Iso />
          <b>{t.juez}</b>
          <span className="ruta-o">{ruta}</span>
          <span className="vec-o"><span>{vector}</span><em>✓</em></span>
        </div>
        {NODOS.map((n) => {
          const L = LEN[n.l]
          const on = n.l === len
          return (
            <button type="button" key={n.l} className={on ? 'nl on' : 'nl'} aria-pressed={on} onClick={() => alLen(n.l)}
                    style={{ '--x': `${n.x}%`, '--y': `${n.y}%`, '--c': `var(--${n.l})` }}>
              <span className="cel"><Logo k={n.l} /></span>
              <span className="nom">{L.nom}</span>
              <span className={L.estado === 1 ? 'est ok' : 'est'}>{estadoDe(L, t)}</span>
            </button>
          )
        })}
      </div>
      <p className="fig fig-orb">
        <b>Fig. 0</b> — {t.orbA} <span>{tr(CASOS[caso].corto, idioma)}</span> · <span className="lc">{LEN[len].nom}</span>. {t.orbB}
      </p>
    </div>
  )
}

function Estudio({ t, idioma, caso, len, listo }) {
  const codigo = useRef(null)
  const term = useRef(null)
  const L = LEN[len]

  useEffect(() => {
    const pre = codigo.current
    const lineas = () => [...term.current.children]
    pre.textContent = ''
    const piezas = []
    resaltar(L[caso], L.kw).forEach(([cl, tx]) => [...tx].forEach((ch) => piezas.push([cl, ch])))
    const pieza = ([cl, ch]) => {
      const s = document.createElement('span')
      if (cl) s.className = cl
      s.textContent = ch
      return s
    }
    if (quieto() || !listo) {
      piezas.forEach((p) => pre.appendChild(pieza(p)))
      lineas().forEach((n) => n.classList.add('vis'))
      return
    }
    lineas().forEach((n) => n.classList.remove('vis'))
    const cursor = document.createElement('span')
    cursor.className = 'cursor'
    const tiempos = []
    let i = 0
    const tecleo = setInterval(() => {
      if (i >= piezas.length) {
        clearInterval(tecleo)
        pre.appendChild(cursor)
        lineas().forEach((n, j) => tiempos.push(setTimeout(() => n.classList.add('vis'), 180 + j * 200)))
        return
      }
      const frag = document.createDocumentFragment()
      for (let k = 0; k < 4 && i < piezas.length; k++, i++) frag.appendChild(pieza(piezas[i]))
      pre.appendChild(frag)
      pre.appendChild(cursor)
    }, 18)
    return () => { clearInterval(tecleo); tiempos.forEach(clearTimeout) }
  }, [L, caso, listo, idioma])

  return (
    <div className="estudio ent d4">
      <div className="consola">
        <div className="panel">
          <div className="cab"><b>{L.arch}</b><span>{CASOS[caso].ruta}</span></div>
          <pre className="pt-codigo" ref={codigo} aria-label={`${L.arch} · ${CASOS[caso].ruta}`} />
        </div>
        <div className="panel">
          <div className="cab"><b>{t.terminal}</b><span>localhost:8080</span></div>
          <pre className="term" ref={term}>
            {TERM[caso].map(([c, tx], j) => (
              <span key={j} className={c ? `ln ${c}` : 'ln'}>{tr(tx, idioma) || ' '}</span>
            ))}
          </pre>
        </div>
      </div>
      <div className="inst">
        <span className="dol">$</span><code>{L.inst}</code><Copiar t={t} texto={L.inst} />
      </div>
      <p className="fig"><b>Fig. 1</b> — {t.fig1}</p>
    </div>
  )
}

const CIFRAS = [[0, null, 'c1'], [5, null, 'c2'], [173, null, 'c3'], [23, 23, 'c4']]

function Cifras({ t }) {
  const caja = useRef(null)
  const nums = useRef([])
  const [dentro, setDentro] = useState(false)

  useEffect(() => {
    const nodo = caja.current
    const poner = (j, v) => { if (nums.current[j]) nums.current[j].textContent = String(v) }
    let pedido = 0
    const contar = () => {
      setDentro(true)
      if (quieto()) { CIFRAS.forEach(([n], j) => poner(j, n)); return }
      const t0 = performance.now()
      const paso = (ahora) => {
        let vivo = false
        CIFRAS.forEach(([n], j) => {
          const q = Math.min(Math.max((ahora - t0 - j * 90) / 1500, 0), 1)
          if (q < 1) vivo = true
          poner(j, Math.round(n * (1 - Math.pow(1 - q, 4))))
        })
        if (vivo) pedido = requestAnimationFrame(paso)
      }
      pedido = requestAnimationFrame(paso)
    }
    if (!('IntersectionObserver' in window)) { contar(); return }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); contar() }
    }, { threshold: .5 })
    io.observe(nodo)
    return () => { io.disconnect(); cancelAnimationFrame(pedido) }
  }, [])

  return (
    <div data-revelar>
    <div className={dentro ? 'cifras vis' : 'cifras'} ref={caja}>
      {CIFRAS.map(([n, de, k], j) => (
        <div key={k}>
          <strong aria-label={de ? `${n}/${de}` : String(n)}>
            <span ref={(el) => { nums.current[j] = el }} aria-hidden="true">0</span>
            {de && <small aria-hidden="true">/{de}</small>}
          </strong>
          <span>{t[k]}</span>
        </div>
      ))}
    </div>
    </div>
  )
}

export default function Heroe({ t, idioma, caso, len, listo, alLen, alPreguntar, alVerIntro }) {
  const nom = LEN[len].nom
  return (
    <header className="pt-heroe">
      <div className="w">
        <div className="pt-lienzo">
          <div className="texto-h">
            <span className="kicker ent">{t.kicker}</span>
            <h1 className="titular">
              <span className="ln"><span>{t.h1a}</span></span>
              <span className="ln"><span>{t.h1b}</span></span>
              <span className="ln"><span><span className="cy">{t.h1c1}</span> {t.h1c2}</span></span>
            </h1>
            <p className="bajada ent d1">{t.bajada}</p>
            <p className="para ent d2">
              {t.paraA} <strong>{tr(CASOS[caso].corto, idioma)}</strong> {t.paraB} <strong className="lc">{nom}</strong>.
              <button type="button" onClick={alPreguntar}>{t.cambiar}</button>
              <button type="button" className="ver-intro" onClick={alVerIntro}>{t.verIntro}</button>
            </p>
            <div className="cta ent d3">
              <button type="button" className="btn" onClick={() => irA('empieza')}>
                <span>{t.ctaEmpezar} {nom}</span><span className="fl" aria-hidden="true">→</span>
              </button>
              <button type="button" className="enl" onClick={() => irA('contrato')}>
                <span>{t.ctaContrato}</span><span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <Orbita t={t} idioma={idioma} caso={caso} len={len} alLen={alLen} />
        </div>
        <Estudio t={t} idioma={idioma} caso={caso} len={len} listo={listo} />
        <Cifras t={t} />
      </div>
    </header>
  )
}
