import { useState, useEffect } from 'react'

const LINKS = ['home', 'about', 'skills', 'experience', 'projects', 'contact']

export default function Nav({ active, go }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const click = (s) => { go(s); setMobileOpen(false) }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 52, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 1.2rem',
        background: scrolled || mobileOpen ? 'rgba(0,4,0,.96)' : 'transparent',
        backdropFilter: scrolled || mobileOpen ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,255,65,.1)' : 'none',
        transition: 'all .3s',
      }}>
        <span style={{ fontFamily: "'Share Tech Mono',monospace", color: '#00ff41', fontSize: '.9rem', letterSpacing: '.1em' }}>
          <span style={{ opacity: .4 }}>&gt;_</span> aloe<span style={{ opacity: .4 }}>.sec</span>
        </span>

        {/* Desktop */}
        <div className="desktop-nav" style={{ display: 'flex', gap: '1.1rem' }}>
          {LINKS.map(s => (
            <button key={s} className="nav-btn" onClick={() => click(s)}
              style={{ color: active === s ? '#00ff41' : '#2e6e2e', textShadow: active === s ? '0 0 8px rgba(0,255,65,.4)' : 'none' }}>
              {s}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <button className="ham-btn" onClick={() => setMobileOpen(o => !o)}
          style={{ background: 'none', border: '1px solid rgba(0,255,65,.3)', borderRadius: 4, padding: '5px 10px', cursor: 'pointer', color: '#00ff41', fontFamily: 'monospace', fontSize: '.85rem' }}>
          {mobileOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div style={{ position: 'fixed', top: 52, left: 0, right: 0, background: 'rgba(0,4,0,.97)', zIndex: 99, borderBottom: '1px solid rgba(0,255,65,.15)', padding: '1rem 1.2rem', display: 'flex', flexDirection: 'column' }}>
          {LINKS.map(s => (
            <button key={s} onClick={() => click(s)}
              style={{ background: 'none', border: 'none', borderBottom: '1px solid rgba(0,255,65,.06)', cursor: 'pointer', fontFamily: "'Share Tech Mono',monospace", fontSize: '.82rem', textTransform: 'uppercase', color: active === s ? '#00ff41' : '#5a9a5a', padding: '.6rem 0', textAlign: 'left' }}>
              <span style={{ color: '#00ff4133' }}>&gt; </span>{s}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
