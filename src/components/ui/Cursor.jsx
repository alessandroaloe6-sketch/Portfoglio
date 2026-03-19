import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ x: -100, y: -100 })
  const ring    = useRef({ x: -100, y: -100 })
  const [clicking, setClicking] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }
    }

    const down = () => setClicking(true)
    const up   = () => setClicking(false)

    const checkHover = (e) => {
      const el = e.target
      const isInteractive = el.closest('a, button, [role="button"]')
      setHovering(!!isInteractive)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousemove', checkHover)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup',   up)

    let raf
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1
      ring.current.y += (pos.current.y - ring.current.y) * 0.1
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 18}px, ${ring.current.y - 18}px)`
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousemove', checkHover)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup',   up)
      cancelAnimationFrame(raf)
    }
  }, [])

  const ringSize = hovering ? 44 : clicking ? 20 : 36

  return (
    <>
      {/* Dot */}
      <div ref={dotRef} style={{
        position: 'fixed', top: 0, left: 0,
        width: 8, height: 8,
        background: '#00ff41',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        boxShadow: '0 0 10px #00ff41, 0 0 20px rgba(0,255,65,.4)',
        transition: 'transform 0.05s linear',
      }} />
      {/* Ring */}
      <div ref={ringRef} style={{
        position: 'fixed', top: 0, left: 0,
        width: ringSize, height: ringSize,
        border: `1px solid rgba(0,255,65,${hovering ? '.8' : '.4'})`,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9998,
        boxShadow: hovering ? '0 0 12px rgba(0,255,65,.3)' : 'none',
        transition: 'width .2s, height .2s, border-color .2s, box-shadow .2s',
        marginLeft: hovering ? -4 : 0,
        marginTop:  hovering ? -4 : 0,
      }} />
    </>
  )
}
