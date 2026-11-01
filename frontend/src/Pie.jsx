import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from './portada/Logo.jsx'
import { ATRIBUCIONES, LEN, REPO } from './portada/datos.js'
import { quieto } from './portada/mover.js'
import './pie.css'

const PRODUCTO = [['contrato', 'nContrato'], ['juez', 'nJuez'], ['seguridad', 'nSeg']]

export default function Pie({ t, raiz, enPortada }) {
  const navegar = useNavigate()
  const [abierto, setAbierto] = useState(false)
  const atrib = useRef(null)
  const marcas = useRef(null)
  const inicio = raiz || '/'

  const ir = (id, len) => navegar(inicio, { state: { ir: id, len }, replace: enPortada })

  const verAtribuciones = () => {
    const ab = !abierto
    setAbierto(ab)
    if (ab) requestAnimationFrame(() => atrib.current?.scrollIntoView({ block: 'nearest', behavior: quieto() ? 'auto' : 'smooth' }))
  }

  const verMarcas = () => marcas.current?.scrollIntoView({ block: 'center', behavior: quieto() ? 'auto' : 'smooth' })

  return (
    <footer className={enPortada ? 'pie' : 'pie pie-interior'}>
      <div className="w">
        <div className="pie-grid">
          <div className="pie-marca">
            <div className="sello">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <defs><path id="pie-circulo" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <g className="giro">
                  <text fontFamily="JetBrains Mono,monospace" fontSize="8.2" fontWeight="500" letterSpacing="2.4" fill="currentColor">
                    <textPath href="#pie-circulo">CERO · POR ANDRE SOLORZANO · </textPath>
                  </text>
                </g>
                <circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <text x="50" y="58" textAnchor="middle" fontFamily="Sora,system-ui,sans-serif" fontWeight="800" fontSize="22"
                      letterSpacing="-1.2" fill="currentColor">AS</text>
                <rect x="44" y="64" width="12" height="2" fill="#22d3ee" />
              </svg>
              <div><strong>{t.sello}</strong><span>{t.licencia}</span></div>
            </div>
            <p className="pie-lema">{t.lema}</p>
          </div>
          <nav className="pie-col" aria-label={t.fProd}>
            <h2>{t.fProd}</h2>
            {PRODUCTO.map(([id, k]) => (
              <button type="button" key={id} onClick={() => ir(id)}>{t[k]}</button>
            ))}
            <Link to={`${raiz}/descargas`}>{t.fDesc}</Link>
          </nav>
          <nav className="pie-col" aria-label={t.fLen}>
            <h2>{t.fLen}</h2>
            {Object.keys(LEN).map((l) => (
              <button type="button" key={l} className="lgl" style={{ '--c': `var(--${l})` }} onClick={() => ir('empieza', l)}>
                <Logo k={l} />{LEN[l].nom}
              </button>
            ))}
          </nav>
          <nav className="pie-col" aria-label={t.fRec}>
            <h2>{t.fRec}</h2>
            <Link to={`${raiz}/guia`}>{t.nDocs}</Link>
            <span className="inerte"><span>{t.fPaper}</span><small>{t.fPrep}</small></span>
            <a href={REPO} rel="noreferrer">GitHub</a>
            <a href={`${REPO}/blob/main/LICENSE`} rel="noreferrer">{t.fLic}</a>
          </nav>
          <nav className="pie-col" aria-label={t.fLegal}>
            <h2>{t.fLegal}</h2>
            <button type="button" onClick={verMarcas}>{t.fMarcas}</button>
            <button type="button" className="pie-btn" aria-expanded={abierto} aria-controls="pie-atribuciones" onClick={verAtribuciones}>
              <span>{t.fAtrib}</span><i aria-hidden="true">+</i>
            </button>
            <span className="inerte"><span>{t.fPriv}</span><small>{t.fPrivD}</small></span>
            <a href={`${REPO}/security`} rel="noreferrer"><span>{t.fSegL}</span><small>{t.fSegD}</small></a>
          </nav>
        </div>
        <div className="atrib" id="pie-atribuciones" ref={atrib} hidden={!abierto}>
          <h3>{t.fAtrib}</h3>
          <ul>
            {ATRIBUCIONES.map(([k, nombre, texto, fuente]) => (
              <li key={k}>
                <span className="atrib-logo"><Logo k={k} /></span>
                <div><b>{nombre}</b> — <span>{t[texto]}</span><small>{fuente}</small></div>
              </li>
            ))}
            <li>
              <span className="atrib-logo atrib-voz" aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="M2 6h3l4-3v10L5 10H2z" fill="currentColor" /><path d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13.5 3.5a6.3 6.3 0 0 1 0 9" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
              </span>
              <div><b>{t.voz}</b> — <span>{t.atVoz}</span><small>elevenlabs.io</small></div>
            </li>
          </ul>
          <p className="nota-a">{t.atNota}</p>
        </div>
        <div className="pie-base">
          <p className="marcas" ref={marcas}>{t.marcas}</p>
          <p className="fin"><span>{t.hechoEn}</span><span>cero.ginit.dev</span></p>
        </div>
      </div>
    </footer>
  )
}
