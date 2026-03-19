import SectionTitle from './ui/SectionTitle.jsx'
import TimelineItem from './ui/TimelineItem.jsx'
import Reveal from './ui/Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section-pad" style={{ position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionTitle label="experience.log" />

        <div className="grid2">
          {/* Formazione */}
          <Reveal direction="left">
          <div>
            <h3 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: '.78rem', color: '#00ff41', marginBottom: '1.3rem', letterSpacing: '.1em' }}>🎓 FORMAZIONE</h3>
            <TimelineItem
              title="Diploma: Cyber Security"
              org="Fondazione ITS Jobs Academy"
              date="Previsto 01/2028"
              badge="IN CORSO"
              desc="Protezione da minacce informatiche, difesa reti e sistemi, gestione rischi, crittografia e analisi forense digitale."
            />
            <TimelineItem
              title="Corso Office + AI"
              org="AKGroup"
              date="2025"
              desc="Word, Excel, PowerPoint con integrazione di strumenti AI per ottimizzare l'operatività d'ufficio."
            />
            <TimelineItem
              title="Diploma SIA"
              org="Istituto Nobel Montalcini"
              date="2021"
              desc="Informatica, economia aziendale e processi organizzativi. Base per valutare rischi IT in ottica business."
            />
          </div>
          </Reveal>

          {/* Esperienze */}
          <Reveal direction="right" delay={150}>
          <div>
            <h3 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: '.78rem', color: '#00ff41', marginBottom: '1.3rem', letterSpacing: '.1em' }}>💼 ESPERIENZE</h3>
            <TimelineItem
              title="Addetto Logistica Farmacia"
              org="Settore farmaceutico"
              date="Gen–Giu 2025"
              desc="Gestione magazzino e coordinamento fornitori con Pharma Service. Registrazione movimentazioni e monitoraggio scadenze."
            />
            <TimelineItem
              title="Operaio Chimico 🇨🇭"
              org="Svizzera"
              date="2024–2025"
              desc="Esperienza internazionale in produzione. Focus su controllo qualità e rispetto rigoroso delle procedure operative."
            />

            {/* Stage box */}
            <div style={{ background: 'rgba(0,14,0,.5)', border: '1px dashed rgba(0,255,65,.27)', borderRadius: 7, padding: '.9rem 1.1rem', marginTop: '.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.42rem', marginBottom: '.4rem' }}>
                <div className="pulse-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: '#ffc800' }} />
                <span style={{ color: '#ffc800', fontSize: '.76rem', letterSpacing: '.04em' }}>CERCANDO STAGE IT</span>
              </div>
              <p style={{ color: '#4a8a4a', fontSize: '.73rem', lineHeight: 1.75 }}>
                Disponibile per stage in{' '}
                <strong style={{ color: '#00ff41' }}>Cybersecurity</strong>,{' '}
                <strong style={{ color: '#00ff41' }}>Network Security</strong> o{' '}
                <strong style={{ color: '#00ff41' }}>IT Support</strong>.
              </p>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
