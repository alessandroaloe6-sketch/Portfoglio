import { useState, useEffect } from 'react'
import Nav        from './components/Nav.jsx'
import Hero       from './components/Hero.jsx'
import About      from './components/About.jsx'
import Skills     from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects   from './components/Projects.jsx'
import Contact    from './components/Contact.jsx'
import MatrixRain from './components/ui/MatrixRain.jsx'
import Cursor     from './components/ui/Cursor.jsx'

const SECTIONS = ['home', 'about', 'skills', 'experience', 'projects', 'contact']

export default function App() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i])
        if (el && window.scrollY >= el.offsetTop - 110) {
          setActive(SECTIONS[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div style={{ background: '#000800', minHeight: '100vh', overflowX: 'hidden', cursor: 'none' }}>
      <Cursor />
      <MatrixRain />
      {/* Background layers */}
      <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse at 50% 0%,#001800,#000800 55%,#000200)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', inset: 0, background: 'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,.17) 3px,rgba(0,0,0,.17) 4px)', zIndex: 0, pointerEvents: 'none' }} />

      <Nav active={active} go={go} />

      <main>
        <Hero       go={go} />
        <About      />
        <Skills     />
        <Experience />
        <Projects   />
        <Contact    />
      </main>

      <footer style={{ textAlign: 'center', padding: '1.4rem', borderTop: '1px solid rgba(0,255,65,.07)', color: '#1a4a1a', fontSize: '.6rem', fontFamily: "'Share Tech Mono',monospace", position: 'relative', zIndex: 1 }}>
        &gt;_ Natale Alessandro Aloe © 2025 ·{' '}
        <span style={{ color: '#00ff4222' }}>chmod +x portfolio.sh && ./portfolio.sh</span>
      </footer>
    </div>
  )
}
