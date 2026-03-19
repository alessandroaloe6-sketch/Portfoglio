import { useState } from 'react'

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false)
  const [hov, setHov] = useState(false)
  const { name, icon, tagline, badge, bc, lang, lc, desc, stack, highlights, link, isCollab } = project

  return (
    <div
      className="proj-card"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: isCollab
          ? `1px solid ${open ? '#ff8c00' : hov ? 'rgba(255,140,0,.5)' : 'rgba(255,140,0,.25)'}`
          : `1px solid ${open ? '#00ff41' : hov ? 'rgba(0,255,65,.4)' : 'rgba(0,255,65,.15)'}`,
        background: open ? (isCollab ? 'rgba(255,140,0,.03)' : 'rgba(0,255,65,.03)') : 'rgba(0,10,0,.6)',
        boxShadow: open ? (isCollab ? '0 0 22px rgba(255,140,0,.1)' : '0 0 22px rgba(0,255,65,.08)') : 'none',
      }}
    >
      {isCollab && (
        <div style={{ padding: '4px 1.1rem', background: 'rgba(255,140,0,.08)', borderBottom: '1px solid rgba(255,140,0,.15)', fontSize: '.55rem', color: '#ff8c00', letterSpacing: '.15em', display: 'flex', alignItems: 'center', gap: '.4rem' }}>
          <span>👥</span> PROGETTO DI GRUPPO · con Tomaa05-t
        </div>
      )}
      {/* Header */}
      <div onClick={() => setOpen(o => !o)} style={{ padding: '1rem 1.1rem', cursor: 'pointer', userSelect: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem', minWidth: 0 }}>
            <span style={{ fontSize: '1.3rem', flexShrink: 0, filter: open ? 'drop-shadow(0 0 7px #00ff41)' : 'none', transition: 'filter .3s' }}>{icon}</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', flexWrap: 'wrap', marginBottom: 3 }}>
                <span style={{ color: '#00ff41', fontSize: '.88rem' }}>{name}</span>
                <span style={{ fontSize: '.55rem', padding: '2px 6px', borderRadius: 3, background: `${bc}18`, color: bc, border: `1px solid ${bc}44` }}>{badge}</span>
              </div>
              <div style={{ color: '#4a8a4a', fontSize: '.7rem' }}>{tagline}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', flexShrink: 0 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: lc, display: 'inline-block' }} />
            <span style={{ color: '#5a8a5a', fontSize: '.63rem' }}>{lang}</span>
            <span style={{ color: '#00ff41', display: 'inline-block', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .3s' }}>▼</span>
          </div>
        </div>
      </div>

      {/* Body */}
      {open && (
        <div style={{ padding: '0 1.1rem 1.1rem' }}>
          <div style={{ height: 1, background: 'linear-gradient(90deg,rgba(0,255,65,.3),transparent)', marginBottom: '1rem' }} />
          <p style={{ color: '#7ab87a', fontSize: '.75rem', lineHeight: 1.85, marginBottom: '1rem' }}>{desc}</p>

          <div style={{ color: '#2a5a2a', fontSize: '.56rem', letterSpacing: '.18em', marginBottom: '.5rem' }}>// HIGHLIGHTS</div>
          {highlights.map((h, i) => (
            <div key={i} style={{ display: 'flex', gap: '.4rem', marginBottom: '.3rem' }}>
              <span style={{ color: '#00ff41', fontSize: '.6rem', marginTop: 3, flexShrink: 0 }}>▸</span>
              <span style={{ color: '#5a8a5a', fontSize: '.72rem', lineHeight: 1.6 }}>{h}</span>
            </div>
          ))}

          <div style={{ color: '#2a5a2a', fontSize: '.56rem', letterSpacing: '.18em', margin: '.8rem 0 .5rem' }}>// TECH STACK</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.32rem', marginBottom: '1rem' }}>
            {stack.map(t => (
              <span key={t} style={{ fontSize: '.62rem', padding: '2px 7px', background: 'rgba(0,255,65,.06)', color: '#00ff41bb', border: '1px solid rgba(0,255,65,.2)', borderRadius: 3 }}>{t}</span>
            ))}
          </div>

          <a href={link} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.4rem', padding: '.55rem', background: 'transparent', border: '1px solid #00ff41', color: '#00ff41', fontFamily: 'inherit', fontSize: '.68rem', borderRadius: 4, textDecoration: 'none', letterSpacing: '.07em', transition: 'background .2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,255,65,.08)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            VIEW ON GITHUB
          </a>

          <div style={{ marginTop: '.7rem', background: 'rgba(0,5,0,.85)', border: '1px solid rgba(0,255,65,.1)', borderRadius: 4, padding: '.45rem .8rem', fontSize: '.6rem', overflowX: 'auto', whiteSpace: 'nowrap' }}>
            <span style={{ color: '#00ff4133' }}>$ </span>
            <span style={{ color: '#3a7a3a' }}>git clone https://github.com/alessandroaloe6-sketch/{name}.git</span>
          </div>
        </div>
      )}
    </div>
  )
}
