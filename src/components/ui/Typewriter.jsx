import { useState, useEffect } from 'react'

export default function Typewriter({ texts, speed = 75, pause = 1800 }) {
  const [out, setOut] = useState('')
  const [i, setI] = useState(0)
  const [c, setC] = useState(0)
  const [del, setDel] = useState(false)
  const [blink, setBlink] = useState(true)

  useEffect(() => {
    const t = setInterval(() => setBlink(x => !x), 530)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const txt = texts[i]; let t
    if (!del && c < txt.length)  t = setTimeout(() => { setOut(txt.slice(0, c + 1)); setC(x => x + 1) }, speed)
    else if (!del)               t = setTimeout(() => setDel(true), pause)
    else if (del && c > 0)       t = setTimeout(() => { setOut(txt.slice(0, c - 1)); setC(x => x - 1) }, speed / 2)
    else { setDel(false); setI(x => (x + 1) % texts.length) }
    return () => clearTimeout(t)
  }, [c, del, i, texts, speed, pause])

  return (
    <span>
      <span style={{ color: '#00ff41' }}>{out}</span>
      <span style={{ opacity: blink ? 1 : 0, color: '#00ff41' }}>█</span>
    </span>
  )
}
