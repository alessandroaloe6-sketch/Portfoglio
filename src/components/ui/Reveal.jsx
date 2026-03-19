import { useEffect, useRef } from 'react'

/**
 * Reveal – scroll-triggered animation wrapper
 * Props:
 *   direction : 'up' | 'left' | 'right' | 'scale'  (default: 'up')
 *   delay     : ms delay before animation (default: 0)
 *   threshold : 0-1, how much of element must be visible (default: 0.15)
 *   style     : extra inline styles on the wrapper div
 */
export default function Reveal({ children, direction = 'up', delay = 0, threshold = 0, style = {} }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`
          el.classList.add('scroll-visible')
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, threshold])

  return (
    <div ref={ref} className={`scroll-hidden scroll-${direction}`} style={style}>
      {children}
    </div>
  )
}
