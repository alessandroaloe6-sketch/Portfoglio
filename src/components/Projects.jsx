import { useState, useEffect } from 'react'
import SectionTitle from './ui/SectionTitle.jsx'
import ProjectCard from './ui/ProjectCard.jsx'
import Reveal from './ui/Reveal.jsx'

const GH_USER = 'alessandroaloe6-sketch'
const GH      = `https://github.com/${GH_USER}`

// Colori per linguaggio (stesso standard di GitHub)
const LANG_COLORS = {
  JavaScript: '#f1e05a',
  Python:     '#3572A5',
  HTML:       '#e34c26',
  CSS:        '#563d7c',
  TypeScript: '#2b7489',
  'C++':      '#f34b7d',
  C:          '#555555',
  Shell:      '#89e051',
}

// Progetto collaborativo (su account del compagno — aggiunto manualmente)
const COLLAB_PROJECT = {
  name:       'Progetto_Analisi_Situazione_Reale',
  icon:       '🏟️',
  tagline:    'Analisi IT · Centro Sportivo',
  badge:      'COLLABORAZIONE',
  bc:         '#ff8c00',
  lang:       'Bash',
  lc:         '#89e051',
  desc:       'Simulazione e analisi della situazione IT di un centro sportivo. Il progetto ha identificato criticità infrastrutturali e proposto miglioramenti concreti, implementando script Bash per automatizzare e ottimizzare i processi.',
  stack:      ['Bash', 'Linux', 'Analisi IT', 'Scripting', 'Infrastruttura'],
  highlights: [
    '🏟️ Simulazione reale di un centro sportivo',
    'Analisi delle criticità IT e proposta di miglioramenti',
    '🐚 Script Bash per automazione dei processi',
    'Progetto di gruppo con Tomaa05-t',
  ],
  link: 'https://github.com/Tomaa05-t/Progetto_Analisi_Situazione_Reale',
  isCollab: true,
}

// Metadati personalizzati per i tuoi progetti esistenti
const META = {
  'magic-flower-react': {
    icon:       '🌸',
    tagline:    "Sito per l'attività della zia",
    badge:      'CLIENTE REALE',
    bc:         '#00cc66',
    highlights: ['Primo progetto con cliente reale', 'UI moderna e responsive in React', 'Componenti riutilizzabili'],
    stack:      ['React', 'JavaScript', 'CSS', 'Responsive'],
  },
  'SPACE-EXPLORER': {
    icon:       '🌌',
    tagline:    'Backend Python · NASA API',
    badge:      'PYTHON · BACKEND',
    bc:         '#3572A5',
    highlights: ['🐍 Backend interamente in Python', 'NASA APOD — foto astronomica del giorno', 'Asteroidi Near-Earth real-time'],
    stack:      ['Python', 'NASA API', 'Requests', 'JSON', 'APOD', 'NeoWs'],
  },
  'GameApi': {
    icon:       '🎮',
    tagline:    'Frontend multiplayer — The GGI',
    badge:      'FRONTEND',
    bc:         '#5588ff',
    highlights: ['Client per gioco multiplayer originale', 'Autenticazione con X-API-Key', 'Documentazione Swagger integrata'],
    stack:      ['JavaScript', 'HTML', 'Node.js', 'REST API', 'Swagger UI'],
  },
}

// Metadati di default per nuovi repo senza personalizzazione
const defaultMeta = (repo) => ({
  icon:       '💻',
  tagline:    repo.language ? `${repo.language} project` : 'Repository',
  badge:      repo.language || 'CODE',
  bc:         LANG_COLORS[repo.language] || '#00ff41',
  highlights: repo.description
    ? [repo.description]
    : ['Repository GitHub'],
  stack:      repo.topics?.length
    ? repo.topics
    : [repo.language || 'Code'].filter(Boolean),
})

export default function Projects() {
  const [repos,   setRepos]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(false)

  useEffect(() => {
    fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=20`)
      .then(r => {
        if (!r.ok) throw new Error('GitHub API error')
        return r.json()
      })
      .then(data => {
        const visible = data.filter(r => !r.fork && !r.archived)
        setRepos(visible)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  // Unisce dati GitHub con i metadati personalizzati
  const ghProjects = repos.map(repo => {
    const meta = META[repo.name] || defaultMeta(repo)
    return {
      name:       repo.name,
      icon:       meta.icon,
      tagline:    meta.tagline,
      badge:      meta.badge,
      bc:         meta.bc,
      lang:       repo.language || 'Code',
      lc:         LANG_COLORS[repo.language] || '#00ff41',
      desc:       repo.description || meta.highlights[0] || 'Repository GitHub',
      stack:      meta.stack,
      highlights: meta.highlights,
      link:       repo.html_url,
    }
  })

  // Aggiunge il progetto collaborativo in cima
  const projects = [COLLAB_PROJECT, ...ghProjects]

  const repoCount = repos.length
  const langs = [...new Set(repos.map(r => r.language).filter(Boolean))].join(' · ')

  return (
    <section id="projects" className="section-pad" style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionTitle label="projects.ls -la" />

        {/* Stats — aggiornate dinamicamente */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.4rem', flexWrap: 'wrap' }}>
          {[
            ['REPO',     loading ? '...' : `${repoCount} pubbliche`],
            ['STACK',    loading ? '...' : langs || 'Python · JavaScript'],
            ['PROGETTO', 'The GGI 🎮'],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.32rem' }}>
              <span style={{ color: '#1e4a1e', fontSize: '.56rem', letterSpacing: '.1em' }}>{l}:</span>
              <span style={{ color: '#00ff4188', fontSize: '.62rem' }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Loading */}
        {loading && !error && (
          <div style={{ padding: '2.5rem', textAlign: 'center', fontFamily: "'Share Tech Mono',monospace", fontSize: '.75rem', color: '#3a7a3a' }}>
            <span style={{ color: '#00ff4133' }}>$ </span>
            <span>git fetch origin — caricamento repo...</span>
            <span className="blink" style={{ marginLeft: 4, color: '#00ff41' }}>█</span>
          </div>
        )}

        {/* Errore */}
        {error && (
          <div style={{ textAlign: 'center', padding: '1.5rem', color: '#ff6666', fontSize: '.75rem', fontFamily: "'Share Tech Mono',monospace" }}>
            ⚠ Impossibile connettersi all'API GitHub.{' '}
            <a href={GH} target="_blank" rel="noopener noreferrer" style={{ color: '#00ff41' }}>Vai su GitHub →</a>
          </div>
        )}

        {/* Cards — una per ogni repo */}
        {!loading && !error && projects.map((p, i) => (
          <Reveal key={p.name} direction="up" delay={i * 100}>
            <ProjectCard project={p} />
          </Reveal>
        ))}

        {/* Banner GitHub */}
        <Reveal direction="up" delay={200}>
          <a href={GH} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.85rem 1.2rem', marginTop: '.5rem', background: 'rgba(0,8,0,.5)', border: '1px solid rgba(0,255,65,.17)', borderRadius: 8, textDecoration: 'none', transition: 'all .25s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,255,65,.5)'; e.currentTarget.style.background = 'rgba(0,255,65,.04)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,255,65,.17)'; e.currentTarget.style.background = 'rgba(0,8,0,.5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
              <span style={{ color: '#00ff41', display: 'flex', alignItems: 'center' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </span>
              <div>
                <div style={{ color: '#00ff41', fontSize: '.8rem', marginBottom: 2 }}>
                  github.com/{GH_USER}
                </div>
                <div style={{ color: '#3a7a3a', fontSize: '.62rem' }}>
                  {loading ? 'caricamento...' : `${repoCount} repositories · ${langs}`}
                </div>
              </div>
            </div>
            <span style={{ color: '#00ff41', fontSize: '1rem' }}>→</span>
          </a>
        </Reveal>

        <Reveal direction="up" delay={300}>
          <div style={{ textAlign: 'center', marginTop: '1.4rem', color: '#1a4a1a', fontSize: '.6rem' }}>
            &gt; Aggiornato automaticamente via GitHub API · The GGI in sviluppo 🎮
          </div>
        </Reveal>
      </div>
    </section>
  )
}
