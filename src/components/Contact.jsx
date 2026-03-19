import SectionTitle from './ui/SectionTitle.jsx'
import Reveal from './ui/Reveal.jsx'

const GH = 'https://github.com/alessandroaloe6-sketch'

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16l.27.92z"/>
  </svg>
)

const EmailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)

const CONTACTS = [
  { icon: <PhoneIcon />,   label: 'Telefono',  value: '+39 328 7823781',                        href: 'tel:+393287823781' },
  { icon: <EmailIcon />,   label: 'Email',     value: 'alessandroaloe6@gmail.com',              href: 'mailto:alessandroaloe6@gmail.com' },
  { icon: <LinkedInIcon />,label: 'LinkedIn',  value: 'linkedin.com/in/alessandro-aloe-59915622a', href: 'https://www.linkedin.com/in/alessandro-aloe-59915622a' },
  { icon: <GitHubIcon />,  label: 'GitHub',    value: 'alessandroaloe6-sketch',                 href: GH },
]

export default function Contact() {
  return (
    <section id="contact" className="section-pad" style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionTitle label="contact.sh" />

        <div style={{ maxWidth: 460, margin: '0 auto', textAlign: 'center' }}>
          <Reveal direction="up">
            <div>
              <h2 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 'clamp(1.2rem,5vw,1.6rem)', color: '#00ff41', marginBottom: '.65rem', fontWeight: 700 }}>
                Get In Touch
              </h2>
              <p style={{ color: '#4a8a4a', fontSize: '.76rem', lineHeight: 1.8, marginBottom: '1.7rem' }}>
                Vuoi propormi uno stage? Collaborare su un progetto? Sono disponibile!
              </p>
            </div>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem', marginBottom: '1.5rem' }}>
            {CONTACTS.map(({ icon, label, value, href }, i) => (
              <Reveal key={label} direction="up" delay={i * 80}>
                <a href={href}
                  style={{ display: 'flex', alignItems: 'center', gap: '.75rem', padding: '.75rem 1rem', background: 'rgba(0,15,0,.5)', border: '1px solid rgba(0,255,65,.13)', borderRadius: 5, textDecoration: 'none', transition: 'all .2s', textAlign: 'left' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#00ff41'; e.currentTarget.style.background = 'rgba(0,255,65,.05)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,255,65,.13)'; e.currentTarget.style.background = 'rgba(0,15,0,.5)' }}>
                  <span style={{ fontSize: '.9rem', width: '1.2rem', flexShrink: 0 }}>{icon}</span>
                  <span style={{ color: '#4a8a4a', fontSize: '.65rem', width: 62, flexShrink: 0 }}>{label}</span>
                  <span style={{ color: '#00ff41aa', fontFamily: "'Share Tech Mono',monospace", fontSize: '.68rem', wordBreak: 'break-all' }}>{value}</span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal direction="scale" delay={100}>
          <a href="https://www.canva.com/design/DAHC5GPJcuI/kyM3Ttf5xAJyE8HVpAog3g/view"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', padding: '.68rem 1.9rem', background: 'transparent', border: '1px solid #00ff41', color: '#00ff41', fontFamily: "'Share Tech Mono',monospace", fontSize: '.72rem', cursor: 'pointer', borderRadius: 4, letterSpacing: '.1em', transition: 'all .2s', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,255,65,.08)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(0,255,65,.2)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            [ SCARICA CV ]
          </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
