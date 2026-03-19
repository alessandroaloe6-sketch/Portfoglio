import { useState, useEffect } from 'react'
import Typewriter from './ui/Typewriter.jsx'
import photo from '../assets/photo.png'

export default function Hero({ go }) {
  const [scanDone, setScanDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setScanDone(true), 3000)
    return () => clearTimeout(t)
  }, [])

  const chips = [
    ['🎓', 'ITS Jobs Academy'],
    ['📍', 'Vailate, CR'],
    ['🐍', 'Python · JS'],
    ['🌍', 'IT · DE · EN'],
    ['🇨🇭', 'Svizzera'],
    ['🎯', 'Cerca Stage'],
  ]

  return (
    <section id="home" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: 'clamp(5.5rem,10vw,6rem) 1.2rem 3rem',
      position: 'relative', zIndex: 1,
    }}>

      {/* ── PHOTO BLOCK ── */}
      <div style={{ position: 'relative', marginBottom: '2.2rem', width: 240, height: 240, flexShrink: 0 }}>

        {/* Hex ring outer */}
        <svg className="hex-ring-1" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 240, height: 240, pointerEvents: 'none', zIndex: 0 }} viewBox="0 0 240 240">
          <polygon points="120,6 222,63 222,177 120,234 18,177 18,63" fill="none" stroke="rgba(0,255,65,.14)" strokeWidth="1" strokeDasharray="6 4"/>
          {[0,1,2,3,4,5].map(i => {
            const a = (i * 60 - 90) * Math.PI / 180
            return (
              <circle key={i} cx={120 + 111*Math.cos(a)} cy={120 + 111*Math.sin(a)} r="3.5" fill="#00ff41" opacity=".4">
                <animate attributeName="opacity" values=".15;.85;.15" dur={`${1.3 + i*.3}s`} repeatCount="indefinite"/>
              </circle>
            )
          })}
        </svg>

        {/* Hex ring inner */}
        <svg className="hex-ring-2" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 188, height: 188, pointerEvents: 'none', zIndex: 0 }} viewBox="0 0 188 188">
          <polygon points="94,5 174,49 174,139 94,183 14,139 14,49" fill="none" stroke="rgba(0,255,65,.07)" strokeWidth="1" strokeDasharray="3 6"/>
        </svg>

        {/* Photo frame */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: 160, height: 160, borderRadius: 8, overflow: 'hidden', zIndex: 1,
          boxShadow: '0 0 30px rgba(0,255,65,.15)',
        }}>
          {/* Background / placeholder */}
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#006400,#009900)', position: 'relative' }}>
            {photo
              ? <img src={photo} alt="Alessandro Aloe" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block', mixBlendMode: 'multiply', filter: 'contrast(1.02) brightness(1.4)' }} />
              : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: '2.8rem', color: '#00ff41', opacity: .65, textShadow: '0 0 20px rgba(0,255,65,.3)' }}>AA</span>
                </div>
            }

            {/* Glitch layer (solo se c'è la foto) */}
            {photo && (
              <div className="photo-glitch" style={{
                position: 'absolute', inset: 0, zIndex: 2,
                backgroundImage: `url(${photo})`,
                backgroundSize: 'cover', backgroundPosition: 'center top',
                mixBlendMode: 'screen',
                filter: 'hue-rotate(120deg) saturate(3)',
              }} />
            )}
          </div>

          {/* Scanlines */}
          <div className="scanlines" style={{ position: 'absolute', inset: 0, zIndex: 3 }} />

          {/* Scan beam */}
          {!scanDone && <div className="scan-beam" style={{ zIndex: 4 }} />}

          {/* Neon overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(0,255,65,.04),transparent 55%,rgba(0,255,65,.07))', zIndex: 3, mixBlendMode: 'screen' }} />

          {/* Border */}
          <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(0,255,65,.45)', borderRadius: 8, zIndex: 5, pointerEvents: 'none' }} />

          {/* Corners */}
          <div className="corner corner-tl" style={{ zIndex: 6 }} />
          <div className="corner corner-tr" style={{ zIndex: 6 }} />
          <div className="corner corner-bl" style={{ zIndex: 6 }} />
          <div className="corner corner-br" style={{ zIndex: 6 }} />

          {/* Verified badge */}
          {scanDone && (
            <div style={{ position: 'absolute', bottom: 7, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,14,0,.9)', border: '1px solid #00ff41', borderRadius: 3, padding: '2px 9px', zIndex: 7, display: 'flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' }}>
              <div className="pulse-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#00ff41' }} />
              <span style={{ color: '#00ff41', fontSize: '.5rem', letterSpacing: '.12em' }}>ID VERIFIED</span>
            </div>
          )}
        </div>
      </div>

      {/* ── TEXT BLOCK ── */}
      <div style={{ textAlign: 'center', maxWidth: 480 }}>
        <div className="reveal-0" style={{ color: '#00ff4133', fontSize: '.6rem', letterSpacing: '.22em', marginBottom: '.5rem' }}>
          &gt; PROFILE_LOADED...
        </div>

        <div className="reveal-1" style={{ fontFamily: "'Orbitron',sans-serif", fontWeight: 900, lineHeight: 1.08, marginBottom: '.5rem' }}>
          <div style={{ fontSize: 'clamp(1.6rem,8vw,3rem)', color: '#00ff41', textShadow: '0 0 30px rgba(0,255,65,.22)' }}>
            {/* Glitch text */}
            <span className="glitch-wrap">
              <span className="glitch-main">NATALE</span>
              <span className="glitch-a" aria-hidden>NATALE</span>
              <span className="glitch-b" aria-hidden>NATALE</span>
            </span>
          </div>
          <div style={{ fontSize: 'clamp(1.2rem,6vw,2.2rem)', color: '#003800', WebkitTextStroke: '1px rgba(0,255,65,.22)' }}>ALESSANDRO</div>
          <div style={{ fontSize: 'clamp(1rem,5vw,1.8rem)', color: '#00ff41' }}>ALOE</div>
        </div>

        <div className="reveal-2" style={{ marginBottom: '1.3rem', minHeight: '1.5em', fontSize: 'clamp(.8rem,3vw,.95rem)', color: '#7ab87a' }}>
          <Typewriter texts={[
            '$ Studente Cyber Security',
            '$ Python & Linux enthusiast',
            '$ Ethical Hacker in training',
            '$ Cercando uno stage IT 🎯',
          ]} />
        </div>

        {/* Info chips */}
        <div className="reveal-3" style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', justifyContent: 'center', marginBottom: '1.4rem' }}>
          {chips.map(([ic, lb]) => (
            <span key={lb} style={{ display: 'inline-flex', alignItems: 'center', gap: '.3rem', padding: '.28rem .65rem', background: 'rgba(0,255,65,.05)', border: '1px solid rgba(0,255,65,.18)', borderRadius: 4, color: '#7ab87a', fontSize: 'clamp(.6rem,2.5vw,.68rem)' }}>
              {ic} {lb}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="reveal-4" style={{ display: 'flex', gap: '.7rem', justifyContent: 'center' }}>
          <button onClick={() => go('projects')} style={{ flex: 1, maxWidth: 155, padding: '.62rem', background: 'transparent', border: '1px solid #00ff41', color: '#00ff41', fontFamily: "'Share Tech Mono',monospace", fontSize: '.68rem', cursor: 'pointer', borderRadius: 4, letterSpacing: '.07em', transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,255,65,.08)'; e.currentTarget.style.boxShadow = '0 0 14px rgba(0,255,65,.2)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none' }}>
            [ PROJECTS ]
          </button>
          <button onClick={() => go('contact')} style={{ flex: 1, maxWidth: 155, padding: '.62rem', background: 'rgba(0,255,65,.05)', border: '1px solid rgba(0,255,65,.3)', color: '#7ab87a', fontFamily: "'Share Tech Mono',monospace", fontSize: '.68rem', cursor: 'pointer', borderRadius: 4, letterSpacing: '.07em', transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#00ff41' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#7ab87a' }}>
            [ CONTACT ]
          </button>
        </div>

        {/* Social Icons */}
        <div className="reveal-4" style={{ display: 'flex', gap: '.8rem', justifyContent: 'center', marginTop: '1rem' }}>
          {/* GitHub */}
          <a href="https://github.com/alessandroaloe6-sketch" target="_blank" rel="noopener noreferrer"
            title="GitHub"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, border: '1px solid rgba(0,255,65,.25)', borderRadius: 6, background: 'rgba(0,255,65,.04)', color: '#7ab87a', transition: 'all .2s', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#00ff41'; e.currentTarget.style.color = '#00ff41'; e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,65,.2)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,255,65,.25)'; e.currentTarget.style.color = '#7ab87a'; e.currentTarget.style.boxShadow = 'none' }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/alessandro-aloe-59915622a" target="_blank" rel="noopener noreferrer"
            title="LinkedIn"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, border: '1px solid rgba(0,255,65,.25)', borderRadius: 6, background: 'rgba(0,255,65,.04)', color: '#7ab87a', transition: 'all .2s', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#00ff41'; e.currentTarget.style.color = '#00ff41'; e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,65,.2)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,255,65,.25)'; e.currentTarget.style.color = '#7ab87a'; e.currentTarget.style.boxShadow = 'none' }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Status bar */}
      <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '2.2rem' }}>
        {[['SYSTEM','ONLINE'],['STAGE','SEEKING'],['STATUS','STUDENTE']].map(([l,v]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.32rem' }}>
            <div className="pulse-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#00ff41', flexShrink: 0 }} />
            <span style={{ color: '#1e4e1e', fontSize: '.55rem', letterSpacing: '.1em' }}>{l}:</span>
            <span style={{ color: '#00ff4188', fontSize: '.55rem' }}>{v}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
