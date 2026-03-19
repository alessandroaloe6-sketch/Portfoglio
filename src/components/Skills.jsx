import SectionTitle from './ui/SectionTitle.jsx'
import SkillBar from './ui/SkillBar.jsx'
import Reveal from './ui/Reveal.jsx'

const HARD = [
  { name: 'Office + AI',           pct: 80, color: '#00cc66' },
  { name: 'Python',                pct: 70, color: '#3572A5' },
  { name: 'Linux',                 pct: 68 },
  { name: 'HTML / CSS / JS',       pct: 65 },
  { name: 'Database (MariaDB/MySQL)', pct: 60 },
  { name: 'C',                     pct: 45 },
]

// ✅ Francese rimosso / Inglese aumentato a B1
const LANGUAGES = [
  { flag: '🇮🇹', name: 'Italiano', level: 'C2 — Madrelingua',      pct: 100 },
  { flag: '🇩🇪', name: 'Tedesco',  level: 'B2 — Interm. avanzato', pct: 65  },
  { flag: '🇬🇧', name: 'Inglese',  level: 'B1 — Intermedio',       pct: 45  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionTitle label="skills.scan" />

        <div className="grid2">
          {/* Hard skills */}
          <Reveal direction="left">
            <div>
              <h3 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: '.78rem', color: '#00ff41', marginBottom: '1.1rem', letterSpacing: '.1em' }}>HARD SKILLS</h3>
              {HARD.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </Reveal>

          {/* Languages */}
          <Reveal direction="right" delay={150}>
            <div>
              <h3 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: '.78rem', color: '#00ff41', marginBottom: '1.1rem', letterSpacing: '.1em' }}>LINGUE</h3>
              {LANGUAGES.map(({ flag, name, level, pct }) => (
                <div key={name} style={{ background: 'rgba(0,12,0,.6)', border: '1px solid rgba(0,255,65,.12)', borderRadius: 5, padding: '.65rem .9rem', marginBottom: '.55rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.32rem' }}>
                    <span style={{ color: '#c8ffc8', fontSize: '.76rem' }}>{flag} {name}</span>
                    <span style={{ color: '#00ff41', fontSize: '.68rem' }}>{level}</span>
                  </div>
                  <div style={{ height: 3, background: 'rgba(0,255,65,.08)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg,#00aa22,#00ff41)', borderRadius: 2, transition: 'width 1.3s ease' }} />
                  </div>
                </div>
              ))}

              {/* Extra info */}
              <div style={{ marginTop: '1.2rem' }}>
                <div style={{ color: '#4a8a4a', fontSize: '.57rem', letterSpacing: '.2em', marginBottom: '.65rem' }}>// EXTRA</div>
                {[['🚗','Patente B'],['🎵','Passione per la musica'],['🇨🇭','Esperienza internazionale (Svizzera)'],['🔐','Cybersecurity enthusiast']].map(([ic, lb]) => (
                  <div key={lb} style={{ display: 'flex', alignItems: 'center', gap: '.6rem', color: '#4a8a4a', fontSize: '.76rem', marginBottom: '.45rem' }}>
                    <span>{ic}</span>{lb}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
