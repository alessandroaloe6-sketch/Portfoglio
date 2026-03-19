import { useState, useEffect, useRef } from 'react'
import SectionTitle from './ui/SectionTitle.jsx'
import Reveal from './ui/Reveal.jsx'

const HARD_SKILLS_TAGS = ['Python', 'Linux', 'HTML/CSS/JS', 'MariaDB', 'C', 'Office + AI']
const SOFT_SKILLS = ['Teamwork', 'Problem Solving', 'Comunicazione interpersonale', 'Puntualità e serietà', 'Competenze organizzative', 'Gestione relazioni', 'Flessibilità operativa']

const TERMINAL = [
  ['cmd', 'cat info.json'],
  ['hi',  '{ nome: "Alessandro Aloe",'],
  ['hi',  '  città: "Vailate (CR)",'],
  ['hi',  '  corso: "Cyber Security ITS",'],
  ['out', '  svizzera: true 🇨🇭,'],
  ['hi',  '  obiettivo: "Stage IT 🎯" }'],
  ['cmd', 'ls hobbies/'],
  ['out', 'musica/  hacking/  python/  nasa/'],
]

function TypingTerminal({ lines }) {
  const [visible, setVisible] = useState([])
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        lines.forEach((line, i) => {
          setTimeout(() => setVisible(v => [...v, i]), i * 320)
        })
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [lines])

  return (
    <div ref={ref} style={{ padding: '.85rem 1rem', fontSize: '.7rem', lineHeight: 1.85 }}>
      {lines.map(([t, v], i) => (
        <div key={i} style={{
          marginBottom: '.22rem',
          opacity: visible.includes(i) ? 1 : 0,
          transform: visible.includes(i) ? 'none' : 'translateX(-6px)',
          transition: 'opacity .3s ease, transform .3s ease',
        }}>
          {t === 'cmd' && <><span style={{ color: '#00ff4144' }}>└─$ </span><span style={{ color: '#c8ffc8' }}>{v}</span></>}
          {t === 'out' && <span style={{ color: '#3d7a3d' }}>{v}</span>}
          {t === 'hi'  && <span style={{ color: '#00ff41' }}>{v}</span>}
          {visible.includes(i) && i === Math.max(...visible) && (
            <span className="blink" style={{ color: '#00ff41', marginLeft: 2 }}>█</span>
          )}
        </div>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-pad" style={{ position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionTitle label="about.me" />

        <div className="grid2">
          {/* Bio */}
          <Reveal direction="left">
            <div>
              <h2 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: '1.25rem', color: '#00ff41', marginBottom: '1rem', fontWeight: 700 }}>Chi Sono</h2>
              <p style={{ color: '#7ab87a', lineHeight: 1.9, fontSize: '.78rem', marginBottom: '.85rem' }}>
                Sono <strong style={{ color: '#00ff41' }}>Alessandro Aloe</strong>, studente di Cybersecurity presso la <strong style={{ color: '#00ff41' }}>Fondazione ITS Jobs Academy</strong>. Un'esperienza in <strong style={{ color: '#00ff41' }}>Svizzera 🇨🇭</strong> mi ha spinto a dedicarmi al 100% all'informatica.
              </p>
              <p style={{ color: '#4a8a4a', lineHeight: 1.9, fontSize: '.78rem', marginBottom: '1rem' }}>
                Il mio background SIA mi permette di valutare i rischi IT anche dal punto di vista del <strong style={{ color: '#00ff41' }}>business impact</strong>. Cerco uno stage per crescere sul campo.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.38rem' }}>
                {HARD_SKILLS_TAGS.map(t => (
                  <span key={t} style={{ padding: '3px 8px', background: 'rgba(0,255,65,.06)', border: '1px solid rgba(0,255,65,.2)', color: '#00ff41aa', borderRadius: 3, fontSize: '.66rem' }}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Terminal */}
          <Reveal direction="right" delay={150}>
            <div style={{ background: 'rgba(0,8,0,.8)', border: '1px solid rgba(0,255,65,.15)', borderRadius: 8, overflow: 'hidden' }}>
              <div style={{ background: 'rgba(0,255,65,.05)', padding: '.4rem .9rem', display: 'flex', gap: '.4rem', alignItems: 'center', borderBottom: '1px solid rgba(0,255,65,.1)' }}>
                {['#ff5f57','#febc2e','#28c840'].map((c, i) => <span key={i} style={{ width: 9, height: 9, borderRadius: '50%', background: c, display: 'inline-block' }} />)}
                <span style={{ color: '#2a5a2a', fontSize: '.62rem', marginLeft: '.3rem' }}>bash — ~/aloe</span>
              </div>
              <TypingTerminal lines={TERMINAL} />
            </div>
          </Reveal>
        </div>

        {/* Soft skills */}
        <Reveal direction="up" delay={100} style={{ marginTop: '1.8rem' }}>
          <div>
            <div style={{ color: '#4a8a4a', fontSize: '.57rem', letterSpacing: '.2em', marginBottom: '.65rem' }}>// SOFT SKILLS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
              {SOFT_SKILLS.map(s => (
                <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: '.27rem', padding: '.27rem .65rem', background: 'rgba(0,255,65,.05)', border: '1px solid rgba(0,255,65,.17)', borderRadius: 4, color: '#7ab87a', fontSize: '.67rem' }}>
                  <span style={{ color: '#00ff41', fontSize: '.58rem' }}>▸</span>{s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
