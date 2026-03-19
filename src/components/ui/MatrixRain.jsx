import { useEffect, useRef } from 'react'

const CHARS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEF@#$%<>{}[]'

export default function MatrixRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const fontSize = 13
    let drops = []
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const cols = Math.floor(canvas.width / fontSize)
      drops = Array.from({ length: cols }, () => Math.random() * -50)
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.fillStyle = 'rgba(0,8,0,0.045)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = `${fontSize}px monospace`

      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        // Head char — brighter
        ctx.fillStyle = `rgba(180,255,180,${Math.random() * 0.4 + 0.3})`
        ctx.fillText(char, i * fontSize, y * fontSize)

        // Trail char
        ctx.fillStyle = `rgba(0,255,65,${Math.random() * 0.15 + 0.05})`
        ctx.fillText(
          CHARS[Math.floor(Math.random() * CHARS.length)],
          i * fontSize,
          (y - 1) * fontSize
        )

        if (y * fontSize > canvas.height && Math.random() > 0.977) {
          drops[i] = 0
        }
        drops[i] += 0.5
      })

      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        opacity: 0.22,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
