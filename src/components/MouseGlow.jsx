import { useEffect, useRef } from 'react'

export default function MouseGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2

    const onMouseMove = (e) => {
      mx = e.clientX
      my = e.clientY
    }

    let raf
    const loop = () => {
      el.style.left = mx + 'px'
      el.style.top = my + 'px'
      raf = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMouseMove)
    raf = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div className="mouse-glow" ref={ref} />
}
