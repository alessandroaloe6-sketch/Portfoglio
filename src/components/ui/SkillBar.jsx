import { useState, useEffect, useRef } from 'react'

export default function SkillBar({ name, pct, color = '#00ff41' }) {
  const [w,       setW]       = useState(0)
  const [counter, setCounter] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setW(pct), 120)

        // Animated counter 0 → pct
        let start = null
        const duration = 1300
        const step = (ts) => {
          if (!start) start = ts
          const progress = Math.min((ts - start) / duration, 1)
          setCounter(Math.floor(progress * pct))
          if (progress < 1) requestAnimationFrame(step)
        }
        setTimeout(() => requestAnimationFrame(step), 120)

        ob.disconnect()
      }
    }, { threshold: 0.1 })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [pct])

  return (
    <div ref={ref} style={{ marginBottom: '.9rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: '.76rem', color: '#c8ffc8' }}>{name}</span>
        <span style={{ fontSize: '.7rem', color, fontVariantNumeric: 'tabular-nums', minWidth: '2.5rem', textAlign: 'right' }}>
          {counter}%
        </span>
      </div>
      <div style={{ height: 5, background: 'rgba(0,255,65,.08)', borderRadius: 3, overflow: 'hidden', border: '1px solid rgba(0,255,65,.12)' }}>
        <div style={{
          height: '100%', width: `${w}%`,
          background: `linear-gradient(90deg,${color}55,${color})`,
          borderRadius: 3,
          transition: 'width 1.3s cubic-bezier(.4,0,.2,1)',
          boxShadow: `0 0 8px ${color}44`,
        }} />
      </div>
    </div>
  )
}
