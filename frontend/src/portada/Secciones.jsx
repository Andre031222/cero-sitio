import { useEffect, useMemo, useRef, useState } from 'react'
import { ATAQUES, REQUISITOS } from '../cifras.js'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Copiar from './Copiar.jsx'
import { CARRILES, CASOS, DEMO, LEN, REQS, STDLIB, tr } from './datos.js'
import { irA, quieto } from './mover.js'
import useVector from './vector.js'

function Cabeza({ n, rotulo, titulo, guia }) {
  return (
    <>
      <div className="cabsec" data-revelar><b>{n}</b><span>{rotulo}</span></div>
      <div data-revelar>
        <h2 className="esc">{titulo}</h2>
        {guia && <p className="pt-guia">{guia}</p>}
      </div>
    </>
  )
}

export function Declara({ t }) {
  const caja = useRef(null)
  const frase = useRef(null)
  const palabras = useMemo(() => t.frase.split(' ').map((w) => [w.replace(/\*/g, ''), w.startsWith('*')]), [t.frase])

  useEffect(() => {
    const sec = caja.current
    const sp = [...frase.current.children]
    if (quieto()) { sp.forEach((s) => s.classList.add('on')); return }
    const mirar = () => {
      const r = sec.getBoundingClientRect()
      const total = sec.offsetHeight - window.innerHeight
      const ini = window.innerHeight * .35
      const p = Math.min(Math.max((ini - r.top) / (ini + total * .8), 0), 1)
      const n = Math.round(p * sp.length)
      sp.forEach((s, i) => s.classList.toggle('on', i < n))
    }
    mirar()
    window.addEventListener('scroll', mirar, { passive: true })
    window.addEventListener('resize', mirar)
    return () => {
      window.removeEventListener('scroll', mirar)
      window.removeEventListener('resize', mirar)
    }
  }, [palabras])

  return (
    <div className="declara" ref={caja}>
      <div className="fijo">
        <div className="w">
          <p ref={frase} aria-label={t.frase.replace(/\*/g, '')}>
            {palabras.map(([w, cy], i) => [
              i > 0 && ' ',
              <span key={i} className={cy ? 'cy' : undefined} aria-hidden="true">{w}</span>,
            ])}
          </p>
        </div>
      </div>
    </div>
  )
}

const BLOQUES = [['HTTP', 'HTTP/1.1'], ['H2', 'HTTP/2'], ['RUT', 'bRut'], ['SEG', 'bSeg'], ['SES', 'bSes'], ['OBS', 'bObs']]

export function Contrato({ t, idioma }) {
  const filas = [...REQS, ...REQS]
  return (
    <section className="sec" id="contrato">
      <div className="w">
        <Cabeza n="01" rotulo={t.s1} titulo={t.s1t} guia={t.s1g} />
        <div className="contrato" data-revelar>
          <div>
            <div className="bloques">
              {BLOQUES.map(([b, k]) => (
                <div key={b}><b>{b}</b><span>{t[k] || k}</span></div>
              ))}
            </div>
            <p className="fig"><b>Fig. 2</b> — {t.fig2}</p>
          </div>
          <div className="lista-req" role="region" aria-label={t.aReq} tabIndex={0}>
            <ul>
              {filas.map(([id, tx], i) => (
                <li key={i} aria-hidden={i >= REQS.length || undefined}>
                  <code>{id}</code><span>{tr(tx, idioma)}</span><em aria-hidden="true">✓</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Juez({ t, len }) {
  const vector = useVector()
  const pista = useRef(null)

  useEffect(() => {
    const ajustar = () => pista.current?.querySelectorAll('.via').forEach((v) => {
      v.style.setProperty('--fin', `${Math.max(v.offsetWidth - 120, 20)}px`)
    })
    ajustar()
    window.addEventListener('resize', ajustar)
    document.fonts?.ready.then(ajustar)
    return () => window.removeEventListener('resize', ajustar)
  }, [])

  return (
    <section className="sec" id="juez">
      <div className="w">
        <Cabeza n="02" rotulo={t.s2} titulo={t.s2t} guia={t.s2g} />
        <div className="juez" ref={pista} data-revelar>
          <div className="carriles">
            {CARRILES.map((c) => (
              <div key={c.l} className={c.l === len ? 'carril yo' : 'carril'} style={{ '--c': `var(--${c.l})`, '--d': c.d }}>
                <span className="len" data-yo={t.tu}><Logo k={c.l} />{LEN[c.l].nom}</span>
                <div className={c.pq && !c.tenue ? 'via' : 'via vacia'}>
                  {c.pq && <span className={c.tenue ? 'pq tenue' : 'pq'}>{c.pq}</span>}
                </div>
                <span className={c.va ? 'res va' : 'res'}>{c.va ? t[c.va] : c.res}</span>
              </div>
            ))}
          </div>
          <div className="nodo">
            <span className="esq a" /><span className="esq b" /><span className="esq c" /><span className="esq d" />
            <h3>{t.juez}</h3>
            <p>{t.juezSub}</p>
            <div className="vector"><b>{vector}</b><em>✓</em></div>
            <div className="pulso"><i /></div>
          </div>
        </div>
        <div className="hechos" data-revelar>
          <div><b>{REQUISITOS}</b><span>{t.hh1}</span></div>
          <div><b>23/23</b><span>{t.hh2}</span></div>
          <div><b>{ATAQUES}/{ATAQUES}</b><span>{t.hhAt}</span></div>
          <div><b>145/146</b><span>{t.hhH2}</span></div>
          <div><b>8/8</b><span>{t.hhPy}</span></div>
        </div>
        <p className="fig" data-revelar><b>Fig. 3</b> — {t.fig3}</p>
      </div>
    </section>
  )
}

export function Seguridad({ t }) {
  return (
    <section className="sec" id="seguridad">
      <div className="w">
        <Cabeza n="03" rotulo={t.s5} titulo={t.s5t} guia={t.s5g} />
        <div className="cve" data-revelar>
          <div className="cve-caso">
            <span className="cve-id pt-mono">CVE-2026-49975</span>
            <h3>{t.cveNom}</h3>
            <ol className="cve-mec">
              <li><b>01</b><span>{t.cve1}</span></li>
              <li><b>02</b><span>{t.cve2}</span></li>
              <li><b>03</b><span>{t.cve3}</span></li>
            </ol>
          </div>
          <div className="cve-flujo">
            <div className="paso-cve">
              <span className="pt-mono">A</span>
              <div><strong>{t.cvePa}</strong><p>{t.cvePaD}</p></div>
              <em className="hecho">{t.cveHecho}</em>
            </div>
            <div className="reqs-cve pt-mono">
              {['H2-050', 'H2-051', 'H2-052', 'H2-053', 'H2-054'].map((r) => <span key={r}>{r}</span>)}
            </div>
            <div className="paso-cve">
              <span className="pt-mono">B</span>
              <div><strong>{t.cvePb}</strong><p>{t.cvePbD}</p></div>
              <em className="hecho">{t.cveHecho}</em>
            </div>
            <div className="paso-cve">
              <span className="pt-mono">C</span>
              <div><strong>{t.cvePc}</strong><p>{t.cvePcD}</p></div>
              <em className="curso">{t.enCurso}</em>
            </div>
          </div>
        </div>
        <p className="fig" data-revelar><b>Fig. 4</b> — {t.fig4}</p>
      </div>
    </section>
  )
}

export function Casos({ t, idioma, caso }) {
  const [activo, setActivo] = useState(caso)
  const demo = useRef(null)
  const orden = [caso, ...Object.keys(CASOS).filter((k) => k !== caso)]
  const d = DEMO[activo]

  useEffect(() => { setActivo(caso) }, [caso])

  useEffect(() => {
    const filas = [...demo.current.children]
    if (quieto()) { filas.forEach((f) => f.classList.add('vis')); return }
    let i = 0
    let plazo = 0
    filas.forEach((f) => f.classList.remove('vis'))
    const paso = () => {
      if (i < filas.length) {
        filas[i].classList.add('vis')
        i++
        plazo = setTimeout(paso, i === filas.length ? 2600 : 520)
      } else {
        filas.forEach((f) => f.classList.remove('vis'))
        i = 0
        plazo = setTimeout(paso, 500)
      }
    }
    paso()
    return () => clearTimeout(plazo)
  }, [activo, idioma])

  return (
    <section className="sec" id="casos">
      <div className="w">
        <Cabeza n="04" rotulo={t.s3} titulo={t.s3t} guia={t.s3g} />
        <div className="casos" data-revelar>
          <div className="lista-casos" role="tablist" aria-label={t.nCasos}>
            {orden.map((k) => {
              const c = CASOS[k]
              const on = k === activo
              return (
                <button type="button" key={k} role="tab" className={on ? 'on' : undefined} aria-selected={on}
                        aria-controls="demo-casos" onClick={() => setActivo(k)}>
                  <span className="n">{c.n}</span>
                  <span className="t">{tr(c.t, idioma)}{k === caso && <small>{t.eleccionTu}</small>}</span>
                  <span className="d">{tr(c.d, idioma)}</span>
                </button>
              )
            })}
          </div>
          <div className="demo" id="demo-casos" role="tabpanel">
            <div className="cab"><b>{d.tit}</b><span>{t.cable}</span></div>
            <div className="cuerpo" ref={demo}>
              {d.l.map(([dir, tx, c], i) => (
                <div key={`${activo}-${i}`}><span className="dir">{dir}</span><span className={c || undefined}>{tr(tx, idioma)}</span></div>
              ))}
            </div>
            <div className="pie-demo">{tr(d.pie, idioma)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

const PUNTOS = Array.from({ length: 144 }, (_, i) => `${(i % 16) * 18 + Math.floor(i / 16) * 28}ms`)

export function Peso({ t, len }) {
  return (
    <section className="sec" id="peso">
      <div className="w">
        <Cabeza n="05" rotulo={t.s4} titulo={t.s4t} />
        <div className="peso" data-revelar>
          <div>
            <h3><span>Cero</span><span>{t.pReal}</span></h3>
            <div className="cero-grande"><b>0</b></div>
            <div className="stdlib">
              {STDLIB.map(([l, v]) => (
                <div key={l} className={l === len ? 'yo' : undefined}>
                  <span>{LEN[l].nom}</span><code>{v}</code>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3><span>{t.pTipico}</span><span>{t.pMarcador}</span></h3>
            <div className="puntos" aria-hidden="true">
              {PUNTOS.map((r, i) => <i key={i} style={{ transitionDelay: r }} />)}
            </div>
            <p className="pt-nota">{t.pNota}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Final({ t, raiz, len }) {
  const L = LEN[len]
  return (
    <section className="final" id="empieza">
      <div className="w" data-revelar>
        <h2>{t.fEmp} <span className="lc">{L.nom}</span>.</h2>
        <div className="inst">
          <span className="dol">$</span><code>{L.inst}</code><Copiar t={t} texto={L.inst} />
        </div>
        <div className="cta">
          <Link className="btn" to={`${raiz}/empezar`}><span>{t.fGuia}</span><span className="fl" aria-hidden="true">→</span></Link>
          <button type="button" className="enl" onClick={() => irA('contrato')}>
            <span>{t.ctaContrato}</span><span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
