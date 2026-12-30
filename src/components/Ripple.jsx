import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { reduceMotion } from '../lib/motion'

// Paper for the navbar and footer: ruled lines that drift like a sheet in the air. Scrolling and the pointer stir them up.
// The large version (footer) has a longer swell.
export default function Ripple({ large = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current, g = canvas.getContext('2d'), box = canvas.parentElement
    const color = getComputedStyle(canvas).color, amp = large ? 2.4 : 1, freq = large ? .5 : 1
    let w = 0, h = 0, lines = 0, time = 0, wind = 0, y = scrollY, px = 0, py = 0, near = 0, over = false, seen = true

    const height = (i, x) => {
      const base = (i + .5) / lines * (h + 24) - 12
      const wave = Math.sin(x * .0062 * freq + i * .2 + time * .7) * (9 + wind * 8) + Math.sin(x * .015 * freq - i * .13 - time * 1.1) * (4 + wind * 6)
      const lift = near && near * Math.exp(-(((x - px) / 90 / amp) ** 2) - ((base - py) / 90) ** 2) * Math.sin(i * .5 - time * 3) * 9
      return base + (wave + lift) * amp
    }
    const draw = () => {
      g.clearRect(0, 0, w, h); g.lineWidth = 1; g.strokeStyle = color
      for (let i = 0; i < lines; i++) {
        g.beginPath()
        for (let x = -10; x <= w + 10; x += 10) g.lineTo(x, height(i, x))
        g.globalAlpha = i % 5 === 2 ? .42 : .2
        g.stroke()
      }
    }
    const size = new ResizeObserver(() => {
      const r = Math.min(devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight; lines = large ? Math.round(h / 17) : 15
      canvas.width = w * r; canvas.height = h * r; g.scale(r, r); draw()
    })
    size.observe(canvas)
    if (reduceMotion) return () => size.disconnect()
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    const tick = (_, ms) => {
      if (!seen) return
      const dt = Math.min(ms / 1000, .05), speed = Math.min(1, Math.abs(scrollY - y) / 40)
      y = scrollY; wind += (speed - wind) * (speed > wind ? .12 : .03); near += ((over ? 1 : 0) - near) * .08
      time += dt * (1 + wind * 1.5); draw()
    }
    const move = e => { if (e.pointerType === 'mouse') { const r = canvas.getBoundingClientRect(); over = true; px = e.clientX - r.left; py = e.clientY - r.top } }
    const leave = () => { over = false }
    view.observe(canvas); gsap.ticker.add(tick); box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave)
    return () => { size.disconnect(); view.disconnect(); gsap.ticker.remove(tick); box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave) }
  }, [large])
  return <canvas ref={ref} className="ripple" aria-hidden="true" />
}
